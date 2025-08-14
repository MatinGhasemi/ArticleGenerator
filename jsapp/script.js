const plush3 = document.querySelectorAll(".plus-h3");
const minush3 = document.querySelectorAll(".minus-h3");
const plush2 = document.getElementById("plus-h2");
const minush2 = document.getElementById("minus-h2");

let h3Count = 3;

const eleh3 = `
<div class="flex flex-col gap-4">
    <input type="text" placeholder="تگ h3" name="h3" id="h3">
    <input type="text" placeholder="متن تگ p"/>
    <textarea dir="ltr" placeholder="هرچه میخواهد دل تنگت در تگ HTML"></textarea>
</div>
`


const customCreateElement = (type)=>{
    if (type === "input"){
        const child = document.createElement("input");
        child.type = "text";
        child.placeholder = "متن تگ p"
        return child
    }
}
document.addEventListener("click",(event)=>{
    if (!event.target) return 0;
    
    const id = event.target.dataset.id;
    if (event.target.matches(".plus-p")){
        const injectPoint = document.getElementById(`injectPoint-p-${id}`);
        const child = customCreateElement("input");
        injectPoint.appendChild(child);
    }else if (event.target.matches(".minus-p")){
        const injectPoint = document.getElementById(`injectPoint-p-${id}`);
        if (injectPoint.lastChild) injectPoint.removeChild(injectPoint.lastChild)
    }else if (event.target.matches(".plus-h3")){;
        const injectPoint = document.getElementById(`injectPoint-h3-${id}`);
        injectPoint.insertAdjacentHTML("beforeend",eleh3);
    }else if (event.target.matches(".minus-h3")){
        const injectPoint = document.getElementById(`injectPoint-h3-${id}`);
        if (injectPoint.lastChild) injectPoint.removeChild(injectPoint.lastChild)
    }
})
plush2.addEventListener("click",()=>{
    let eleh2 = `<div class="section mt-4 section-article"><div><div class="flex flex-col gap-4"><input type="text" placeholder="تگ H2" name="H2" id="H2"><div class="p-tag-${h3Count-1}-container"><div class="flex justify-between items-center"><p>متن های تگ P</p><div class="flex gap-2"><div data-id="${h3Count}" class="minus-p border w-8 h-8 flex pb-1 cursor-pointer items-center justify-center rounded-full">-</div><div data-id="${h3Count}" class="plus-p border w-8 h-8 flex pb-1 cursor-pointer items-center justify-center rounded-full">+</div></div></div><div id="injectPoint-p-${h3Count}" class="flex flex-col gap-1 mt-2"><input type="text" placeholder="متن تگ p"></div></div><textarea dir="ltr" placeholder="هرچه میخواهد دل تنگت در تگ HTML"></textarea></div><div class="px-4"><div class="flex justify-between items-center"><p>اضافه کردن بخش h3</p><div class="flex gap-2"><div data-id="${h3Count+1000}" class="minus-h3 border w-8 h-8 flex pb-1 cursor-pointer items-center justify-center rounded-full">-</div><div data-id="${h3Count+1000}" class="plus-h3 border w-8 h-8 flex pb-1 cursor-pointer items-center justify-center rounded-full">+</div></div></div><div id="injectPoint-h3-${h3Count+1000}" class="mt-4 flex flex-col gap-4"></div></div></div></div>`;
    h3Count ++

    const injectPoint = document.getElementById("injectPointH2");
    injectPoint.insertAdjacentHTML("beforeend",eleh2)
})

