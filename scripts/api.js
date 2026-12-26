async function api(url, body) {
    const res = await fetch(url, body && {
        method: "POST", headers: {
            "Content-Type": "application/json"
        }, body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ( {
    }));
    if (!res.ok) throw new Error(data.error || "Something went wrong. Is the server running?");
    return data;
}
