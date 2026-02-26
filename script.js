let sections = document.auerySelectorAll('section');
let naveLinks = document.auerySelectorAll('header nav a');

window.onscroll = () =>{
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height= sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset +  height){
            naveLinks.forEach(links =>{
                links.classList.remove('active');
                docuù.querySelector('header nav a[href*='+ id +']').classList.add('active');

             })

            }
        
    });

    
}
