
const path = require('path');
const fs = require('fs');
const os=require('os');
const EventEmitter = require('events');
const emitter = new EventEmitter();
//1
function LogCurrentPath() {
    console.log({File:__filename,Dir:__dirname});
}
LogCurrentPath();

//2
function FileName(p){
    console.log(path.basename(p));
}
FileName("/user/files/report.pdf");

//3
function ObjToPath(obj){
    console.log(path.format(obj));
}
ObjToPath({dir: "folder", name: "app", ext: ".js"});


//4
function FileExtension(p){
    console.log(path.extname(p));
}
FileExtension("/docs/readme.md");

//5
//5.1
function PathToObject(p){
    console.log(path.parse(p));
}
PathToObject("/home/app/main.js");

//5.2
function PathToObjectLimit(p){
    console.log({name:path.parse(p).name,ext:path.parse(p).ext});
}
PathToObjectLimit("/home/app/main.js");

//6
function CheckPath(p){
    console.log(path.isAbsolute(p));
}
CheckPath("/home/user/file.txt");

//7
function ArrayToPath(p){
    console.log(path.join(...p));
}
ArrayToPath(["src","components", "App.js"]);

//8
function ResolvePath(p){
    console.log(path.resolve(p));
}
ResolvePath("./index.js");

//9
function JoinPaths(...p){
    console.log(path.join(...p));
}
JoinPaths("/folder1", "folder2/file.txt");

//10
function DeletFileAsync(f){
    fs.unlink(f, (err) => {
        if (err) {
            if (err.code === 'ENOENT') {
                console.log(`The ${f} does not exist`);
            } else {
                console.error(err);
            }
            console.error(err);
        } else {
            console.log(`The ${f} is deleted`);
        }
    });
}
DeletFileAsync("/path/to/file.txt");

//11
function CreateFolderSync(f){
    try {
        fs.mkdirSync(f);
        console.log(`The ${f} is created`);
    } catch (err) {
        if (err.code === 'EEXIST') {
            console.log(`The ${f} already exists`);
        } else {
            console.error(err);
        }
    }
}
CreateFolderSync("new_folder");

//12
function eventListiner(){
    emitter.on("start",()=>{
      console.log("Welcome event triggered!")
    })
    emitter.emit("start");
}
eventListiner();

//13
function customEvent(name){
    emitter.on("login",()=>{
        console.log(`User logged in:${name}`)
    })
    emitter.emit("login")
}
customEvent("Ahmed");

//14
 function ReadFileSync(f){
    try {
        const data = fs.readFileSync(f, "utf-8");
        console.log("the file content =>", data);
    } catch (err) {
        console.error(err);
    }
}
ReadFileSync("notes.txt");

//15
function WriteToFileAsync(path,content){
    fs.writeFileSync(path,content,(err)=>{
        console.log(err);
    })
}
WriteToFileAsync("./async.txt","Async save")

//16
function CheckDir(dir){
        console.log(fs.existsSync(dir));
}
CheckDir("./new_folder")

//17
function OsInfo(){
    console.log(`{Platform:${os.platform},Arch:${os.arch}}`)
}
OsInfo();