const now = new Date();

export const day = now.toLocaleDateString("en-US", {
        weekday: "short"
});

export const date = now.toLocaleDateString("en-US",{
        day: "numeric",
        month: "long",
        year: "numeric"
});