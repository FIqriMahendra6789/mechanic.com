const allSideMenu = document.querySelectorAll('#sidebar .side__menu.top li a');

allSideMenu.forEach(item=> {
    const li = item.parentElement;

    item.addEventListener('click', function() {
        allSideMenu.forEach(i=> {
            i.parentElement.classList.remove('active');
        })
        li.classList.add('active');
    })
});


const btnfilter = document.querySelectorAll(".produk-box ul li");
const imgItem = document.querySelectorAll(".produk-list img");

btnfilter.forEach(data => {
    data.onclick = () => {
        btnfilter.forEach(data => {
            data.className = "";
        });

        data.className = "active";

        // filter image
        const btnText = data.textContent;
        imgItem.forEach(img => {
            img.style.display = "none";
            if(img.getAttribute("data-filter") == 
            btnText.toLowerCase() || btnText == "All Produk") {
                img.style.display = "block";

            }


        } )

    };
});