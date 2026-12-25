// task 1 - Done !
const myname: string = "Sardor";
console.log(myname);

// task 2 - Done !
// const age: number = "12" // 2 chi task uchun spetsialno xato qildim

// noEmitOnError false bolganda error ko'rsatdi va error bolgani bilan ham dist/ folder yaratdi
// noEmitOnError true bolganda error ko'rsatdi lekin dist/ folder yaratmadi

// task 3 - Done ! 
const title: string = "Matematika"; // "Alifbo" ni "Matematikaga almashtirdim 5task uchun"
const pages: number = 200; // "200" turganda string is not assignable to type number dedi . To'gri kodda 200 turadi
console.log(title , pages); // pages number bolgani bilan "200" da qoshtirnoq bor shunga bu string

// task4
// dist/index.js da :string , :number  yoqoldi chunki browser va node typescript tushunmaydi ula shunchaki javascript tushunadi 

// task5 
// men 3 chi taskdagi title ni "Alifbodan" "Matematikaga" almashtirdim va kompilyatsya qilmasdan shunchaki node dist/index.js ni yozib ko'rdim va u eski outputni chiqardi chunki yangi yozgan ts codim js ga kompilyatsya qilinmagan edi keyin kodni kompilyatsya qilib yana node dist/index.js qilib kordim va rezultatda yozgan "Matematika 200" chibqdi 