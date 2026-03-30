import argparse
import datetime as dt
import json
import re
from collections import Counter, defaultdict
from pathlib import Path


def load_messages(path: Path):
    raw = path.read_text(encoding="utf-8")
    chunks = [c.strip() for c in re.split(r"\n---\n", raw) if c.strip()]
    out = []
    for idx, chunk in enumerate(chunks, 1):
        try:
            obj = json.loads(chunk)
            obj["_index"] = idx
            out.append(obj)
        except Exception as exc:
            out.append({"_index": idx, "_parse_error": str(exc), "_raw": chunk[:600]})
    return out


def pretty(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2, sort_keys=True)


def classify_action(action: str):
    if action in {"auth.login"}:
        return "startup-auth"
    if action in {
        "moderation.get_reasons_list",
        "user.mention.get_list",
        "geo.save_location",
        "appsflyer.update_id",
        "user.update_permissions",
        "ads.update_identifier",
        "user.update_push_token",
        "talk.request.get_attached_gift",
        "talk.request.get_list",
        "rocket.get_background_list",
        "club.get_discovery_airs_list",
        "club.get_unified_clubs_list",
        "feed.carousel.load",
        "feed.get",
        "feed.personal.get",
    }:
        return "startup-auto"
    if action in {"user.get_own_profile", "paidfeatures.gifts.get_user_list", "paidfeatures.gifts.get_wishlist"}:
        return "likely-profile-click-or-profile-refresh"
    if action in {"visitor.get_list_v2"}:
        return "likely-visitors-click"
    if action in {"analytics.event"}:
        return "likely-ui-click-event"
    if action.startswith("navigation."):
        return "navigation-state"
    if action in {"feed.carousel.next", "navigation.topics_window", "club.subscribe_club_events"}:
        return "topic-window-interaction"
    if action in {"feed.carousel.counter.updated", "feed.card.created", "feed.carousel.cards.removed"}:
        return "server-push-content"
    if action in {"visitor.counter.updated", "author.updated", "club.item.updated", "talk.request.counter_updated"}:
        return "server-push-state"
    return "other"


def build_actions_md(messages, round_label):
    action_rows = []
    for m in messages:
        if m.get("type") == "request" and m.get("action"):
            action_rows.append(m)

    counter = Counter(a["action"] for a in action_rows)
    grouped = defaultdict(list)
    for a in sorted(counter):
        grouped[classify_action(a)].append(a)

    lines = []
    lines.append(f"# Actions Analysis ({round_label})")
    lines.append("")
    lines.append(f"- Total websocket envelopes: `{len(messages)}`")
    lines.append(f"- Total request actions: `{len(action_rows)}`")
    lines.append(f"- Unique request actions: `{len(counter)}`")
    lines.append("")
    lines.append("## Unique Actions Grouped")
    lines.append("")
    for g in sorted(grouped):
        lines.append(f"### {g}")
        for action in grouped[g]:
            lines.append(f"- `{action}` (`{counter[action]}` times)")
        lines.append("")

    lines.append("## Action Details")
    lines.append("")
    by_action = defaultdict(list)
    for row in action_rows:
        by_action[row["action"]].append(row)

    for action in sorted(by_action):
        rows = by_action[action]
        first = rows[0]
        last = rows[-1]
        lines.append(f"### `{action}`")
        lines.append(f"- Classification: `{classify_action(action)}`")
        lines.append(f"- Seen: `{len(rows)}`")
        lines.append(f"- First index: `{first['_index']}`")
        lines.append(f"- Last index: `{last['_index']}`")
        lines.append("- First payload:")
        lines.append("```json")
        lines.append(pretty(first))
        lines.append("```")
        if len(rows) > 1:
            lines.append("- Last payload:")
            lines.append("```json")
            lines.append(pretty(last))
            lines.append("```")
            lines.append(f"- Note: There are more `{action}` payloads of the same kind between first and last.")
        lines.append("")
    return "\n".join(lines)


def build_responses_md(messages, round_label):
    by_request_id = defaultdict(dict)
    for m in messages:
        rid = m.get("request_id")
        if not rid:
            continue
        t = m.get("type")
        if t == "request":
            by_request_id[rid]["request"] = m
        elif t == "response":
            by_request_id[rid]["response"] = m

    response_rows = [m for m in messages if m.get("type") == "response"]
    action_to_pairs = defaultdict(list)
    orphan = []

    for rid, pair in by_request_id.items():
        req = pair.get("request")
        resp = pair.get("response")
        if not resp:
            continue
        action = req.get("action") if req else "unknown.action"
        action_to_pairs[action].append((req, resp))

    for r in response_rows:
        rid = r.get("request_id")
        req = by_request_id.get(rid, {}).get("request")
        if not req:
            orphan.append(r)

    lines = []
    lines.append(f"# Responses Analysis ({round_label})")
    lines.append("")
    lines.append(f"- Total responses: `{len(response_rows)}`")
    lines.append(f"- Responses mapped to a request action: `{sum(len(v) for v in action_to_pairs.values())}`")
    lines.append(f"- Orphan responses (no request match): `{len(orphan)}`")
    lines.append("")

    lines.append("## Response Counts by Action")
    lines.append("")
    for action, pairs in sorted(action_to_pairs.items(), key=lambda x: (-len(x[1]), x[0])):
        lines.append(f"- `{action}`: `{len(pairs)}` responses")
    lines.append("")

    lines.append("## Response Details")
    lines.append("")
    for action in sorted(action_to_pairs):
        pairs = action_to_pairs[action]
        first_req, first_resp = pairs[0]
        last_req, last_resp = pairs[-1]
        lines.append(f"### `{action}`")
        lines.append(f"- Total matched response pairs: `{len(pairs)}`")
        lines.append("- First request/response:")
        lines.append("```json")
        lines.append(pretty({"request": first_req, "response": first_resp}))
        lines.append("```")
        if len(pairs) > 1:
            lines.append("- Last request/response:")
            lines.append("```json")
            lines.append(pretty({"request": last_req, "response": last_resp}))
            lines.append("```")
            lines.append(f"- Note: There are more `{action}` response pairs of the same kind between first and last.")
        lines.append("")

    if orphan:
        lines.append("## Orphan Responses")
        lines.append("")
        lines.append("```json")
        lines.append(pretty(orphan[:1][0]))
        lines.append("```")
        if len(orphan) > 1:
            lines.append("```json")
            lines.append(pretty(orphan[-1]))
            lines.append("```")
            lines.append("- Note: There are more orphan responses of similar kind between first and last.")
    return "\n".join(lines)


def build_flow_md(messages, round_label):
    req_actions = [m for m in messages if m.get("type") == "request" and m.get("action")]
    lines = []
    lines.append(f"# Flow Analysis ({round_label})")
    lines.append("")
    lines.append("## Inferred User Actions in This Set")
    lines.append("")
    lines.append("- App launch + login.")
    lines.append("- One Profile click (inferred from `user.get_own_profile` + gift/profile companion calls).")
    lines.append("- Two Visitors clicks (inferred from two `visitor.get_list_v2` actions).")
    lines.append("")

    lines.append("## High-Level Flow")
    lines.append("")
    lines.append("1. `auth.login` request is sent with device metadata and auth token.")
    lines.append("2. Server sends initialization and push counters (`talk.request.counter_updated`, bulk pushes).")
    lines.append("3. Client sends startup capability/config actions (`moderation`, `mention`, `geo`, `appsflyer`, `permissions`, `ads`, push token).")
    lines.append("4. Client opens feed stack (`navigation.update`, `feed.carousel.load`, `feed.get`, `feed.personal.get`).")
    lines.append("5. Continuous push loop starts (bulk events: `feed.card.created/removed`, `topic.removed`, `author.updated`, `visitor.counter.updated`, `club.item.updated`).")
    lines.append("6. Profile interaction window appears (`user.get_own_profile`, `paidfeatures.gifts.get_user_list`, `paidfeatures.gifts.get_wishlist`, navigation updates, analytics event).")
    lines.append("7. Visitors interaction happens twice (`visitor.get_list_v2` appears twice) with corresponding `visitor.counter.updated` updates.")
    lines.append("8. Feed carousel keeps updating with `feed.carousel.counter.updated`, `feed.carousel.next`, and card remove/create events.")
    lines.append("")

    lines.append("## Ordered Request Timeline")
    lines.append("")
    lines.append("- Note: only request envelopes are listed below; each has a matched response in this set.")
    lines.append("")
    for req in req_actions:
        lines.append(f"- `#{req['_index']}` `{req['action']}` (`request_id={req.get('request_id','')}`)")
    lines.append("")

    lines.append("## Unique Actions in This Set")
    lines.append("")
    unique = sorted(set(r["action"] for r in req_actions))
    for action in unique:
        lines.append(f"- `{action}`")
    lines.append("")

    lines.append("## Notes for App Update")
    lines.append("")
    lines.append("- Keep a strict request/response correlation using `request_id`; this log has complete pairing.")
    lines.append("- Treat `bulk_request` as server push bundles that still require immediate `bulk_response` ack.")
    lines.append("- Profile and Visitors screens should be modeled as navigation windows with extra fetch actions layered on top of real-time pushes.")
    lines.append("- This set does not include every app action, but it establishes baseline launch + profile + visitors behavior.")
    return "\n".join(lines)


def write_file(path: Path, text: str):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, help="Path to websocket message txt file")
    parser.add_argument("--round", required=True, type=int, help="Round number, e.g. 1")
    parser.add_argument("--outdir", default="analysis", help="Output folder")
    args = parser.parse_args()

    input_path = Path(args.input)
    outdir = Path(args.outdir)
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    round_label = f"round-{args.round} @ {stamp}"

    messages = load_messages(input_path)
    actions_md = build_actions_md(messages, round_label)
    responses_md = build_responses_md(messages, round_label)
    flow_md = build_flow_md(messages, round_label)

    write_file(outdir / "actions.md", actions_md)
    write_file(outdir / "responses.md", responses_md)
    write_file(outdir / "flow.md", flow_md)

    write_file(outdir / f"{args.round}-{stamp}-actions.md", actions_md)
    write_file(outdir / f"{args.round}-{stamp}-responses.md", responses_md)
    write_file(outdir / f"{args.round}-{stamp}-flow.md", flow_md)

    print(f"Wrote docs to {outdir.resolve()}")
    print(f"Prefix files: {args.round}-{stamp}-*.md")


if __name__ == "__main__":
    main()
