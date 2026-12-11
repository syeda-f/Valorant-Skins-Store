async function loadSkins() {
    const res = await fetch('/api/skins');
    const skins = await res.json();
    const tbody = document.querySelector('tbody');
    let html = '';
    // (grid w/ image, name, summarized details, price) `
    //create a grid layout with 7 rows and 3 columns
        for (let i = 0; i < 7; i++) { 
            html += '<tr>'; 
            for (let j = 0; j < 3; j++) { 
                const s = skins[i * 3 + j];
                if (s) { //display the skin only if it exists (to avoid errors when there are less than 20 skins)
                    html += `
                
                <td class="home">
                    <div class="grid">
                    <a href="/product/${s.skinId}">
                        <img class="png" src="${s.imageOne}" alt="${s.skinName}">
                    </a>
                    <br>
                    <p class="p" style="font-size: 40px">${s.skinName}</p>
                    <span class="price" style="font-size: 30px; gap:4px;">${s.radianites}
                    <img src="/images/radianites.png" alt="Radianites" width="28" height="28">
                    </span>
                    <br><br>
                    <p class="p" style="font-size: 15px"> ${s.description} </p>
                    </div>
                </td>
            `;
        } 
    }
        html += '</tr>'; //close the row after 4 columns
    }
    tbody.innerHTML = html; //set the innerHTML of the tbody to the generated HTML
}

loadSkins();
