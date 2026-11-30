window.themeSwitcher = {
    setTheme: function (themeName) {
        return new Promise(function (resolve, reject) {
            const themeLink = document.getElementById("syncfusion-theme");
            if (!themeLink) {
                reject(new Error("The Syncfusion theme stylesheet link was not found."));
                return;
            }

            const href = "_content/Syncfusion.Blazor.Themes/" + themeName + ".css";
            const cleanup = function () {
                themeLink.removeEventListener("load", onLoad);
                themeLink.removeEventListener("error", onError);
            };
            const onLoad = function () {
                cleanup();
                resolve();
            };
            const onError = function () {
                cleanup();
                reject(new Error("The Syncfusion theme stylesheet failed to load: " + href));
            };

            themeLink.addEventListener("load", onLoad, { once: true });
            themeLink.addEventListener("error", onError, { once: true });
            themeLink.href = href;
        });
    }
};
