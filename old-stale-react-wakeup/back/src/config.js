const WSS_URL = "wss://wizdom.wakie.com/v2/";
const DEFAULT_UDID = "062123a9-a0f2-3874-89a8-61ed044b7921";

function getDefaultPayload(token) {
  if (!token) {
    throw new Error('Token is required');
  }
  
  const now = new Date().toISOString().slice(0, 19).replace('T', 'T');
  
  return {
    action: "auth.login",
    content: {
      auth_token: token,
      device_meta: {
        "_a4": "32d84b6d96fa6822",
        "_a5": "32d84b6d96fa6822",
        "_a6": "32d84b6d96fa6822",
        "_cpu_abi": "armeabi-v7a",
        "_cpu_abi2": "armeabi",
        "_current_wifi": {
          "mac_address": "02:00:00:00:00:00",
          "ssid": "<unknown ssid>"
        },
        "_d4": "3edaaca304f63109",
        "_d5": "3edaaca304f63109",
        "_d6": "3edaaca304f63109",
        "_display": "sdk_gphone_x86-userdebug 11 RSR1.240422.006 12134477 dev-keys",
        "_external_files_dir": "/storage/emulated/0/Android/data/com.wakie.android/files",
        "_f4": "60729536953c2d68fdd46f47eb9309e",
        "_f5": "efcbb04c9bfff1f280165f20e48d6325",
        "_f6": "efcbb04c9bfff1f280165f20e48d6325",
        "_g4": "3edaaca304f63109",
        "_g5": "3edaaca304f63109",
        "_g6": "3edaaca304f63109",
        "_h4": "7a4b104d1029b4319c53b08d2d6c9853",
        "_h5": "855cb06e5b288ba3d170fd9efdb44417",
        "_h6": "855cb06e5b288ba3d170fd9efdb44417",
        "_host": "r-a60501e1e68e289e-hm01",
        "_id": "RSR1.240422.006",
        "_internal_files_dir": "/data/user/0/com.wakie.android/files",
        "_m4": "315d04daee1583bbd8230b9218381cf562ca6280d666c9f4d78cac7fc3002f0d",
        "_osversion": "5.4.249-android11-2-00004-g212a7aaded26-ab10688362",
        "_product": "sdk_gphone_x86",
        "_release": "11",
        "_serial": "unknown",
        "brand": "google",
        "device": "generic_x86_arm",
        "hardware": "ranchu",
        "manufacturer": "Google",
        "mobile_operator": "Android",
        "model": "sdk_gphone_x86",
        "session_id": "n3Vw1ESl5HpMI698J3D12fIEVEmPQTQL"
      },
      is_invisible: false,
      is_return_paidfeatures: true,
      is_return_profile: true,
      mcc_country: "us",
      now: now
    },
    request_id: "auth.login_initial",
    type: "request"
  };
}

module.exports = {
  WSS_URL,
  DEFAULT_UDID,
  getDefaultPayload
};
