async function loadSkins() {
    const res = await fetch('/api/skins');
    const skins = await res.json();
    const tbody = document.querySelector('tbody');
    let html = '';
    // (grid w/ image, name, summarized details, price) `
    //create a grid layout with 5 rows and 4 columns
        for (let i = 0; i < 7; i++) { 
            html += '<tr>'; 
            for (let j = 0; j < 3; j++) { 
                const s = skins[i * 3 + j];
                if (s) { //display the skin only if it exists (to avoid errors when there are less than 20 skins)
                    html += `
                <td>
                    <a href="/product/${s.skinId}">
                        <img src="${s.imageOne}" alt="${s.skinName}" style="width: 100px; height: auto;">
                    </a>
                    ${s.skinName}
                    ${s.description}
                    ${s.radianites}
                </td>
            `;
        } 
    }
        html += '</tr>'; //close the row after 4 columns
    }
    tbody.innerHTML = html; //set the innerHTML of the tbody to the generated HTML
}

loadSkins();
