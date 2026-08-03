const code = `
// Portfolio Experience

class Portfolio {

    constructor(){

        this.stack = [
            "HTML5",
            "CSS3",
            "JavaScript"
        ];

    }


    initialize(){

        UI.mount();

        Animation.start();

    }

}


// System Online
`;

let index = 0;

function typeCode(){

    document.querySelector("#code")
        .textContent = code.slice(0,index);

    index++;

    if(index <= code.length){

        setTimeout(typeCode,40);

    }

}

typeCode();