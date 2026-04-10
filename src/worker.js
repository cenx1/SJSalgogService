export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        // Serve the prototype page from the root URL while preserving static asset routing.
        if (url.pathname === "/") {
            url.pathname = "/code.html";
            request = new Request(url.toString(), request);
        }

        return env.ASSETS.fetch(request);
    },
};
