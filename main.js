//=================================== PART 1 ===================================

//Question 1:
// function logFileInfo() {
//     console.log("Current file path:", __filename);
//     console.log("Current directory:", __dirname);
// }
// logFileInfo();


//Question 2:
// const path = require('path');
// function getFileName(filePath) {
//     return path.basenamename(filePath);
// }
// console.log(getFileName('/home/user/docs/file.txt'));


//Question 3:


//Question 4:
// const path = require('path');
// function getFileExtension(filePath) {
//     return path.extname(filePath);
// }
// console.log(getFileExtension('/home/user/docs/file.txt'));
// console.log(getFileExtension('script.js'));


//Question 5:
// const path = require('path');
// function parseFilePath(filePath) {
//     const parsed = path.parse(filePath);
//     return {
//         name: parsed.name, 
//         ext: parsed.ext    
//     };
// }
// console.log(parseFilePath('/home/user/docs/file.txt'));


//Question 6:
// const path = require('path');
// function isAbsolutePath(filePath) {
//     return path.isAbsolute(filePath);
// }
// console.log(isAbsolutePath('/home/user/docs/file.txt'));


//Question 7:
// const path = require('path');
// function joinSegments(...segments) {
//     return path.join(...segments);
// }
// console.log(joinSegments('home', 'user', 'docs', 'file.txt'));


//Question 8:
// const path = require('path');
// function resolveToAbsolute(relativePath) {
//     return path.resolve(relativePath);
// }
// console.log(resolveToAbsolute('docs/file.txt'));


//Question 9:
// const path = require('path');
// function joinTwoPaths(path1, path2) {
//     return path.join(path1, path2);
// }
// console.log(joinTwoPaths('/home/user', 'docs/file.txt'));


//Question 10:

//Question 11:
// const fs = require('fs');
// function createFolderSync(folderPath) {
//     try {
//         fs.mkdirSync(folderPath, { recursive: true });
//         console.log('Folder created successfully');
//     } catch (err) {
//         console.error('Error creating folder:', err.message);
//     }
// }
// createFolderSync('./newFolder');


//Question 12:
// const EventEmitter = require('events');
// const emitter = new EventEmitter();
// emitter.on('start', () => {
//     console.log('Welcome event triggered.');
// });
// emitter.emit('start');


//Question 13:
// const EventEmitter = require('events');
// const emitter = new EventEmitter();
// emitter.on('login', (username) => {
//     console.log(`USer : ${username} logged in.`);
// });
// emitter.emit('login', 'Adham');


//Question 14:
// const fs = require('fs');
// function readFileSyncAndLog(filePath) {
//     try {
//         const data = fs.readFileSync(filePath, 'utf8');
//         console.log(`the file content => "${data}"`);
//     } catch (err) {
//         console.error('Error reading file:', err.message);
//     }
// }
// readFileSyncAndLog('1.txt');

//Question 15:
// const fs = require('fs');
// function writeFileAsync(filePath, content) {
//     fs.writeFile(filePath, content, 'utf8', (err) => {
//         if (err) {
//             console.error('Error writing to file:', err.message);
//         } else {
//             console.log('File written successfully!');
//         }
//     });
// }
// writeFileAsync('./example.txt', 'Hello, this is async write!');


//Question 16:
// const fs = require('fs');
// function checkDirectoryExists(dirPath) {
//     try {
//         return fs.statSync(dirPath).isDirectory();
//     } catch (err) {
//         return false;
//     }
// }
// console.log(checkDirectoryExists('./notes.txt'));


//Question 17:
// const os = require('os');
// function getSystemInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()          
//     };
// }
// console.log(getSystemInfo());