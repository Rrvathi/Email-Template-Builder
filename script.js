function generateTemplate() {
    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;
    let buttonText = document.getElementById("buttonText").value;
    let buttonLink = document.getElementById("buttonLink").value;

    let template = `
        <div style="font-family: Arial; padding:20px;">
            <h2>${title}</h2>
            <p>${content}</p>
            <a href="${buttonLink}" 
               style="display:inline-block; padding:10px 20px; background:blue; color:white; text-decoration:none; border-radius:5px;">
               ${buttonText}
            </a>
        </div>
    `;

    document.getElementById("preview").innerHTML = template;
}