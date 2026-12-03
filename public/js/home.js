async function loadSkins() {
    const res = await fetch('/api/skins');
    const skins = await res.json();
    const tbody = document.querySelector('tbody');
    // (grid w/ image, name, summarized details, price)
    tbody.innerHTML = skins.map(s => `
        <% for (let i = 0; i < 5; i++) { %> 
            <tr>
            <% for (let j = 0; j < 4; j++) { %> 
                <td>
                    <img src="${s.imageOne}" href="products.ejs?id=${s.skinId}">
                    ${s.skinName}
                    ${s.description}
                    ${s.radianites}
                </td>
            <% } %>
            </tr>
        <% } %>

 `).join('');
}

loadSkins();
