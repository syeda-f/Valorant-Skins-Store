async function loadSkins() {
    const res = await fetch('/api/skins');
    const skins = await res.json();
    const tbody = document.querySelector('tbody');
    let html = '';
    // (grid w/ image, name, summarized details, price) `
        for (let i = 0; i < 5; i++) { 
            html += '<tr>'; 
            for (let j = 0; j < 4; j++) { 
                const s = skins[i * 4 + j];
                if (s) {
                    html += `
                <td>
                    <a href="/products?id=${s.skinId}">
                        <img src="${s.imageOne}" alt="${s.skinName}" style="width: 100px; height: auto;">
                    </a>
                    ${s.skinName}
                    ${s.description}
                    ${s.radianites}
                </td>
            `;
        } 
    }
        html += '</tr>';
    }
    tbody.innerHTML = html;
}

loadSkins();
