const sectionH1 = ()=>{
    let getH1Section = document.querySelector(".section-h1");
    getH1Section = getH1Section.children[0].children
    const h1 = `<h1>${getH1Section[0].value}</h1>`;
    const ptagsElements = getH1Section[1].children[1].children
    let pTag = "";
    Array.from(ptagsElements).forEach((p)=>{
        pTag += `<p>${p.value}</p>`
    })
    const customHtml = getH1Section[2].value

    const section = `
    <section>
        ${h1}
        ${pTag}
        ${customHtml}
    </section>
    `;
    return section
}
const sectionH2 = ()=>{
    const H2Sections = document.querySelectorAll(".section-article");
    let h2Sections = "";

    H2Sections.forEach((section)=>{
        const getH2Section = section.children[0].children[0].children
        
        let h3div = '';
        const getH3Section = section.children[0].children[1].children[1].children
        const arrayH3 = Array.from(getH3Section)
        
        if (arrayH3.length > 0){
            arrayH3.forEach((h3)=>{
                const h3Childs = h3.children
                h3div += `
                    <div className="mt-8">
                        <h3>${h3Childs[0].value}</h3>
                        <p>${h3Childs[1].value}</p>
                        ${h3Childs[2].value}
                    </div>
                `
            })
        }
        const h1 = `<h2>${getH2Section[0].value}</h2>`;
        const ptagsElements = getH2Section[1].children[1].children
        let pTag = "";
        Array.from(ptagsElements).forEach((p)=>{
            pTag += `<p>${p.value}</p>`
        })
        const customHtml = getH2Section[2].value

        const sections = `
        <section>
            ${h1}
            ${pTag}
            ${customHtml}
            ${h3div}
        </section>
        `;
        h2Sections += sections
    })
    const article = `<article>${h2Sections}</article>`;
    return article
}

const submitBtn = document.getElementById("submitBtn");
submitBtn.addEventListener("click",()=>{
    submitBtn.innerHTML = '<div class="w-2 h-2 bg-white rounded-full"></div><div class="w-2 h-2 bg-white rounded-full"></div><div class="w-2 h-2 bg-white rounded-full"></div><div class="w-2 h-2 bg-white rounded-full"></div><div class="w-2 h-2 bg-white rounded-full"></div>';   
    const childs = submitBtn.childNodes
    for(i=0 ; i<5 ; i++){
        setTimeout(()=>{
            // childs[i].classList.add("animate-bounce")
        },100)
    }

    // const h1section = sectionH1();
    // const h2sections = sectionH2();
})