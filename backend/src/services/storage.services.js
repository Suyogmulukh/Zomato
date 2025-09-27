const Imagekit = require("imagekit");

const imagekit = new Imagekit({
  publicKey: process.env.Imagekit_Public_Key,
  privateKey: process.env.Imagekit_Private_Key,
  urlEndpoint: process.env.Imagekit_Url_EndPoint,
});

async function uploadFile(file, fileName) {
  const result = await imagekit.upload({
    file: file,
    fileName: fileName,
  });
  return result;
}

module.exports = {
  uploadFile,
};
