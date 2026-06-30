function plotGraph() {
    const exp = document.getElementById("equation").value.trim();
    if (!exp) return alert("Enter an expression.");
    document.getElementById("graph").innerHTML = "";
    try {
        functionPlot({
            target: "#graph",
            width: 740,
            height: 500,
            grid: true,
            data: [{ fn: exp }]
        });
    } catch {
        return alert("Invalid Expression");
    }
    const f = math.compile(exp);
    let roots = [];
    for (let x = -100; x < 100; x += 0.5) {
        let y1, y2;
        try {
            y1 = f.evaluate({ x });
            y2 = f.evaluate({ x: x + 0.5 });
        } catch {
            continue;
        }
        if (!isFinite(y1) || !isFinite(y2)) continue;
        if (Math.abs(y1) < 1e-6)
            roots.push(x.toFixed(4));
        if (y1 * y2 < 0) {
            let l = x, r = x + 0.5;
            for (let i = 0; i < 30; i++) {
                let m = (l + r) / 2;
                f.evaluate({ x: l }) * f.evaluate({ x: m }) <= 0 ? r = m : l = m;
            }
            roots.push(((l + r) / 2).toFixed(4));
        }
    }
    roots = [...new Set(roots)];
    document.getElementById("roots").innerHTML =
        "<b>Roots:</b> " +
        (roots.length ? roots.join(", ") : "No real roots found.");
}