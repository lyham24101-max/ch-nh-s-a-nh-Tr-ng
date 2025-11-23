import { GoogleGenAI, Modality } from "@google/genai";
import { ImageFile, ImageOptions } from '../types';

const getAiClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const generateImageFromPrompt = async (parts: any[], prompt: string): Promise<string | null> => {
    const ai = getAiClient();
    // Tạo một mảng mới để tránh thay đổi mảng ban đầu
    const finalParts = [...parts, { text: prompt }];
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      // Sửa cấu trúc `contents` thành một mảng các đối tượng Content
      contents: [{ parts: finalParts }],
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
        throw new Error("Tạo ảnh thất bại. Phản hồi từ mô hình không hợp lệ hoặc có thể đã bị chặn vì lý do an toàn.");
    }

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          return `data:${mimeType};base64,${base64ImageBytes}`;
        }
    }
    
    throw new Error("Tạo ảnh thất bại. Mô hình không trả về ảnh.");
};

const buildImagePrompt = (userPrompt: string, basePrompt: string, options: ImageOptions): string => {
    let prompt = `${basePrompt} "${userPrompt}".`;
    prompt += ` Tạo ảnh kết quả với tỷ lệ khung hình ${options.aspectRatio}.`;
    if (options.enhanceTo8k) {
        prompt += " Nâng cấp hình ảnh lên chất lượng 8K với độ chi tiết và sắc nét tối đa.";
    }
    return prompt;
};

export const restoreImage = async (imageData: string, mimeType: string, userPrompt: string, options: ImageOptions): Promise<string | null> => {
    const parts = [{ inlineData: { data: imageData, mimeType } }];
    
    let prompt = `**Phân tích và phục chế ảnh chuyên sâu.**
**Mục tiêu chính:** Phục chế ảnh cũ, mờ, hỏng, hoặc đen trắng thành một bức ảnh chất lượng cao, màu sắc sống động và rõ nét, trong khi **bảo toàn tuyệt đối** danh tính và biểu cảm của người trong ảnh.

**Quy trình xử lý từng bước:**
1.  **Nhận dạng và bảo toàn đối tượng chính:**
    *   **Yêu cầu cốt lõi và bất biến:** Xác định (các) khuôn mặt trong ảnh. Giữ nguyên 100% các đặc điểm nhận dạng gốc: cấu trúc khuôn mặt, hình dáng mắt, mũi, miệng, tai. Không được thay đổi biểu cảm, ánh mắt, hay thần thái của người trong ảnh. Đây là ưu tiên cao nhất.
    *   Giữ nguyên tư thế, dáng người, và trang phục gốc. Chỉ cải thiện chi tiết và màu sắc của trang phục, không thay đổi kiểu dáng.

2.  **Khử nhiễu và sửa chữa hư hỏng:**
    *   Sử dụng thuật toán khử nhiễu thông minh để loại bỏ nhiễu hạt (grain/noise) mà không làm mất chi tiết quan trọng.
    *   Tự động phát hiện và xóa bỏ các vết trầy xước, nếp gấp, đốm bẩn một cách liền mạch.

3.  **Tăng cường độ nét và chi tiết (Upscaling & Enhancement):**
    *   Tăng độ phân giải của ảnh.
    *   Làm rõ các chi tiết bị mờ trên khuôn mặt, tóc, quần áo và hậu cảnh. Tóc cần được tái tạo lại các sợi một cách tự nhiên. Da cần được làm mịn nhưng vẫn giữ được cấu trúc tự nhiên.

4.  **Phục hồi và tô màu (Colorization):**
    *   Nếu là ảnh đen trắng, hãy tô màu lại một cách thực tế. Phân tích bối cảnh để chọn tông màu phù hợp và tự nhiên cho da, tóc, trang phục và môi trường.
    *   Nếu là ảnh màu đã phai, hãy khôi phục lại màu sắc gốc, tăng độ bão hòa và độ tương phản để ảnh sống động trở lại.`;

    if (userPrompt.trim()) {
        prompt += `\n**Ghi chú bổ sung từ người dùng:** "${userPrompt}".`;
    }

    prompt += `\nSau cùng, tạo ảnh kết quả với tỷ lệ khung hình ${options.aspectRatio}.`;
    if (options.enhanceTo8k) {
        prompt += " Nâng cấp hình ảnh lên chất lượng 8K với độ chi tiết và sắc nét tối đa.";
    }

    return generateImageFromPrompt(parts, prompt);
};

export const editImage = async (imageData: string, mimeType: string, userPrompt: string, options: ImageOptions): Promise<string | null> => {
    const parts = [{ inlineData: { data: imageData, mimeType } }];
    const basePrompt = `Vui lòng chỉnh sửa hình ảnh sau dựa trên yêu cầu này:`;
    const fullPrompt = buildImagePrompt(userPrompt, basePrompt, options);
    return generateImageFromPrompt(parts, fullPrompt);
};

export const mergeImages = async (image1: ImageFile, image2: ImageFile, userPrompt: string, options: ImageOptions): Promise<string | null> => {
    const parts = [
        { inlineData: { data: image1.data, mimeType: image1.mimeType } },
        { inlineData: { data: image2.data, mimeType: image2.mimeType } }
    ];
    const basePrompt = `Ghép, tổng hợp hoặc trộn hai hình ảnh được cung cấp theo hướng dẫn sau:`;
    const fullPrompt = buildImagePrompt(userPrompt, basePrompt, options);
    return generateImageFromPrompt(parts, fullPrompt);
};