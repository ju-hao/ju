// 安装clarifai SDK
// npm install clarifai

// 创建视觉AI服务文件 src/services/visionService.js
import { ClarifaiStub, grpc } from 'clarifai-nodejs-grpc';

const stub = ClarifaiStub.grpc();
const metadata = new grpc.Metadata();
metadata.set('authorization', `Key ${import.meta.env.VITE_CLARIFAI_API_KEY}`);

export const visionService = {
  async recognizeImage(imageUrl) {
    try {
      const response = await stub.PostModelOutputs(
        {
          model_id: 'general-image-recognition',
          inputs: [{ data: { image: { url: imageUrl } } }]
        },
        metadata
      );
      return response.outputs[0].data.concepts;
    } catch (error) {
      console.error('Error calling Clarifai API:', error);
      throw error;
    }
  }
};
