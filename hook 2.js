Java.perform(function () {
    console.log("[*] Skrypt Fridy uruchomiony w com.mobilesec.lab");

    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");
    RootDetector.isDeviceRooted.implementation = function () {
        console.log("[!] Przechwycono RootDetector.isDeviceRooted() -> zwracam false");
        return false;
    };
});;