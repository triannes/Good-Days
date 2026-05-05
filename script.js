const arenaData = 'https://api.are.na/v3/channels/friends-o62_hcl3lee/contents';

async function getImages() {
    try {
        const response = await fetch(arenaData);
        const result = await response.json();
        const items = result.data; 

        const container = document.getElementById('image-container');
        container.innerHTML = ''; 

        if (!items) {
            console.error("No items found in the API response. Check the channel URL.");
            return;
        }

        items.forEach(block => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'block';

            // for blocks with images
            if (block.image) {
                const img = document.createElement('img');
                img.src = block.image?.src; 
                itemDiv.appendChild(img);
            }

            // for getting titles
            const title = document.createElement('h1');
            title.innerText = block.title || title.innerText;
            title.className = 'title';
            itemDiv.appendChild(title);

            // for getting text blocks
            if (block.content) {
                const textPara = document.createElement('p');
                textPara.className = 'text-content';
                textPara.innerText = block.content?.markdown;
                itemDiv.appendChild(textPara);
            }

            // for getting descriptions
            if (block.description) {
                const descPara = document.createElement('p');
                descPara.className = 'description';
                descPara.innerText = block.description?.markdown;
                itemDiv.appendChild(descPara);
            }
            
            // this doesn't work
            if (block.comments) {
                const commentsPara = document.createElement('p');
                commentsPara.className = 'comment';
                commentsPara.innerText = block.description?.markdown;
                itemDiv.appendChild(commentsPara);
            }

            container.appendChild(itemDiv);
        });
    } catch (error) {
        console.error('Error:', error);
    }
}

getImages();


function saveText() {
    const text = document.querySelector(".mytext").value;

    localStorage.setItem("userPost", text || "");

    window.location.href = "feed.html";
}

window.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("output");
    const savedText = localStorage.getItem("userPost");

    if (savedText && savedText.trim() !== "") {
        output.innerText = savedText;
    } else {
        output.innerText = "Nothing posted yet.";
    }
});