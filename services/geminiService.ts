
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
    
    let prompt = `Thực hiện phục chế và nâng cấp chất lượng cho bức ảnh cũ này với mức độ chi tiết và chân thực cao nhất. Tuân thủ các chỉ thị có độ ưu tiên cao nhất sau đây:
1. **Bảo toàn tuyệt đối danh tính và biểu cảm gốc:** Đây là yêu cầu quan trọng nhất. Kết quả cuối cùng phải giữ lại hoàn toàn thần thái, cảm xúc và các đặc điểm nhận dạng của người trong ảnh. Không được phép thay đổi hay "sáng tạo" làm sai lệch so với ảnh gốc.
2. **Ánh mắt & Hướng nhìn:** Bảo toàn tuyệt đối vector và tiêu điểm của ánh mắt gốc. Không có bất kỳ sai lệch nào về hướng nhìn.
3. **Màu & Độ sáng:** Khôi phục màu sắc một cách tự nhiên (nếu là ảnh đen trắng, chuyển thành ảnh màu chân thực) và cân bằng lại độ sáng, độ tương phản. Tuy nhiên, phải bảo toàn được sắc thái và biểu cảm tinh tế ban đầu. Không thay đổi nét cười hay các biểu cảm khác trên khuôn mặt.
4. **Cấu trúc khuôn mặt:** Duy trì chính xác tỷ lệ của mũi (sống mũi, chóp mũi, cánh mũi), miệng, cằm và các đường nét khác trên khuôn mặt. Không thay đổi hình học khuôn mặt.
5. **Xử lý hậu kỳ:** Loại bỏ các vết trầy xước, nếp gấp, mờ, nhiễu hạt và các hư hỏng khác do thời gian. Tăng cường độ sắc nét và chi tiết cho tóc, da, và quần áo một cách tinh tế.
`;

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
