export function truncateText(text, wordLimit = 15) {
    const words = text.trim().split(/\s+/);

    if (words.length <= wordLimit) {
        return text;
    }

    const truncatedText = words.slice(0, wordLimit).join(" ");

    return `${truncatedText}...`;
}
