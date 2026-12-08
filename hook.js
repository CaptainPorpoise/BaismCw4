Java.perform(function () {
    console.log("[*] Skrypt Fridy uruchomiony w com.mobilesec.lab");

    Java.enumerateLoadedClasses({
        onMatch: function (className) {
            if (
                className.indexOf("RootDetector") !== -1 ||
                className.indexOf("Networking") !== -1
            ) {
                console.log("[+] Znaleziono klasę: " + className);
            }
        },
        onComplete: function () {
            console.log("[*] Zakończono skanowanie klas.");
        }
    });
});