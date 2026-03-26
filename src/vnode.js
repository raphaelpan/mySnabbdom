export default function myvnode(sel, data, children, text, elm) {
    const key = data ? data.key : undefined;
    return { sel, data, children, text, elm, key }
}