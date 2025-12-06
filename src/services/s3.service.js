const AWS = require('aws-sdk');
const s3 = new AWS.S3();

exports.uploadBuffer = async (buffer, key, mimetype) => {
  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: key,
    Body: buffer,
    ContentType: mimetype,
    ACL: 'private'
  };
  const res = await s3.upload(params).promise();
  return res.Location; // the URL
};
