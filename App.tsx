
import React, { useState, useEffect } from 'react';
import { AppTab, ImageFile, ImageOptions, Style } from './types';
import * as geminiService from './services/geminiService';
import Header from './components/Header';
import TabButton from './components/TabButton';
import ImageUploader from './components/ImageUploader';
import OutputSettings from './components/OutputSettings';
import Loader from './components/Loader';
import ResultDisplay from './components/ResultDisplay';
import PreviewModal from './components/PreviewModal';
import KidStyles from './components/BabyTetStyles'; // Renamed internally but file name is the same

// --- DATA FOR STYLES ---
const styles: {
  [theme: string]: {
    [gender: string]: Style[];
  };
} = {
  tet: {
    girl: [
      { id: 'tet-girl-aodai', title: 'Bé mặc áo dài đỏ – Mừng Xuân', prompt: 'Chuyển đổi hình ảnh của bé gái để bé mặc một bộ áo dài Tết màu đỏ rực rỡ cách điệu, không khí xung quanh là ngày Tết, có hoa mai hoặc hoa đào, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-girl-hoamai', title: 'Bé với hoa mai – Xuân về', prompt: 'Chỉnh sửa ảnh để bé gái đang vui vẻ bên cạnh một cành hoa mai vàng rực rỡ, bối cảnh là sân nhà ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-girl-congchua', title: 'Bé gái công chúa Tết', prompt: 'Biến bé gái thành một nàng công chúa Tết, mặc trang phục lộng lẫy theo phong cách cung đình xưa, đầu đội mấn, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-girl-yem', title: 'Bé mặc yếm đào & váy đụp', prompt: 'Tạo hình ảnh bé gái mặc bộ yếm đào và váy đụp truyền thống, đầu quấn khăn mỏ quạ, đang vui chơi trong sân đình ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-girl-hoian', title: 'Bé Tết Hội An – Lồng đèn', prompt: 'Ghép ảnh bé gái vào khung cảnh phố cổ Hội An về đêm với những chiếc lồng đèn đầy màu sắc của ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-girl-chohoa', title: 'Bé tại chợ hoa', prompt: 'Tạo hình ảnh bé gái đang đi dạo hoặc được bế ở chợ hoa ngày Tết, xung quanh là đủ loại hoa khoe sắc, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      // New Tet Backgrounds
      { id: 'tet-girl-bg-ongdo', title: 'Phố ông đồ', prompt: 'Ghép ảnh của bé gái vào phông nền một khu phố ông đồ ngày Tết với câu đối đỏ và hoa mai/đào. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-flowermarket', title: 'Chợ hoa Tết rực rỡ', prompt: 'Ghép ảnh của bé gái vào phông nền một khu chợ hoa Tết rực rỡ với đủ loại hoa như cúc vàng, đào, mai. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-flowerstreet', title: 'Đường hoa xuân', prompt: 'Ghép ảnh của bé gái vào phông nền một con đường hoa xuân với đèn lồng, mái vòm hoa trang trí lộng lẫy. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-redwall', title: 'Phông tường đỏ Tết', prompt: 'Ghép ảnh của bé gái vào phông nền một bức tường đỏ ngày Tết được trang trí với đồng tiền vàng, bánh chưng, và bao lì xì. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-village', title: 'Làng quê mùa xuân', prompt: 'Ghép ảnh của bé gái vào phông nền một làng quê Việt Nam mùa xuân với nhà tranh, bụi tre, ao sen. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-temple', title: 'Cổng chùa ngày Tết', prompt: 'Ghép ảnh của bé gái vào phông nền cổng một ngôi chùa hoặc đền được trang trí Tết theo phong cách Việt Nam. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-hanok', title: 'Phong cảnh Hanok Hàn Quốc', prompt: 'Ghép ảnh của bé gái vào phông nền một ngôi nhà Hanok Hàn Quốc mùa Seollal với tuyết rơi nhẹ và đèn lồng. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-banhchung', title: 'Góc bếp nấu bánh chưng', prompt: 'Ghép ảnh của bé gái vào phông nền đứng cạnh một góc bếp đang nấu bánh chưng với nồi bánh và bếp củi ấm cúng. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-tree', title: 'Bên cây đào/mai', prompt: 'Ghép ảnh của bé gái vào phông nền bên cạnh một cây đào hoặc cây mai đang trổ bông rực rỡ. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
      { id: 'tet-girl-bg-oldmarket', title: 'Phiên chợ Tết cổ truyền', prompt: 'Ghép ảnh của bé gái vào phông nền một phiên chợ Tết cổ truyền với gánh hàng, bánh mứt, và đồ chơi dân gian. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
    ],
    boy: [
        { id: 'tet-boy-aodai', title: 'Bé mặc áo dài Tết', prompt: 'Chuyển đổi hình ảnh của bé trai để bé mặc một bộ áo dài Tết màu đỏ hoặc xanh cách điệu, đầu đội khăn xếp, không khí xung quanh là ngày Tết, có hoa mai hoặc hoa đào, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'tet-boy-ongdo', title: 'Bé làm "ông đồ"', prompt: 'Biến bé trai thành một "ông đồ" nhí, mặc áo dài, ngồi bên nghiên mực và giấy đỏ, bối cảnh là phố ông đồ ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'tet-boy-banhchung', title: 'Bé bên bánh chưng', prompt: 'Tạo hình ảnh bé trai đang ngồi gói bánh chưng hoặc ngồi cạnh nồi bánh chưng đang nấu, không khí gia đình ngày Tết ấm cúng, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'tet-boy-nongdan', title: 'Bé nông dân xưa', prompt: 'Tạo hình ảnh bé trai mặc bộ quần áo nông dân xưa (áo nâu, quần rộng), đang chơi đùa trong sân nhà ở làng quê ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'tet-boy-hoian', title: 'Bé Tết Hội An – Lồng đèn', prompt: 'Ghép ảnh bé trai vào khung cảnh phố cổ Hội An về đêm với những chiếc lồng đèn đầy màu sắc của ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'tet-boy-chohoa', title: 'Bé tại chợ hoa', prompt: 'Tạo hình ảnh bé trai đang đi dạo hoặc được bế ở chợ hoa ngày Tết, xung quanh là đủ loại hoa khoe sắc, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        // New Tet Backgrounds (same as girls)
        { id: 'tet-boy-bg-ongdo', title: 'Phố ông đồ', prompt: 'Ghép ảnh của bé trai vào phông nền một khu phố ông đồ ngày Tết với câu đối đỏ và hoa mai/đào. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-flowermarket', title: 'Chợ hoa Tết rực rỡ', prompt: 'Ghép ảnh của bé trai vào phông nền một khu chợ hoa Tết rực rỡ với đủ loại hoa như cúc vàng, đào, mai. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-flowerstreet', title: 'Đường hoa xuân', prompt: 'Ghép ảnh của bé trai vào phông nền một con đường hoa xuân với đèn lồng, mái vòm hoa trang trí lộng lẫy. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-redwall', title: 'Phông tường đỏ Tết', prompt: 'Ghép ảnh của bé trai vào phông nền một bức tường đỏ ngày Tết được trang trí với đồng tiền vàng, bánh chưng, và bao lì xì. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-village', title: 'Làng quê mùa xuân', prompt: 'Ghép ảnh của bé trai vào phông nền một làng quê Việt Nam mùa xuân với nhà tranh, bụi tre, ao sen. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-temple', title: 'Cổng chùa ngày Tết', prompt: 'Ghép ảnh của bé trai vào phông nền cổng một ngôi chùa hoặc đền được trang trí Tết theo phong cách Việt Nam. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-hanok', title: 'Phong cảnh Hanok Hàn Quốc', prompt: 'Ghép ảnh của bé trai vào phông nền một ngôi nhà Hanok Hàn Quốc mùa Seollal với tuyết rơi nhẹ và đèn lồng. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-banhchung', title: 'Góc bếp nấu bánh chưng', prompt: 'Ghép ảnh của bé trai vào phông nền đứng cạnh một góc bếp đang nấu bánh chưng với nồi bánh và bếp củi ấm cúng. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-tree', title: 'Bên cây đào/mai', prompt: 'Ghép ảnh của bé trai vào phông nền bên cạnh một cây đào hoặc cây mai đang trổ bông rực rỡ. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'tet-boy-bg-oldmarket', title: 'Phiên chợ Tết cổ truyền', prompt: 'Ghép ảnh của bé trai vào phông nền một phiên chợ Tết cổ truyền với gánh hàng, bánh mứt, và đồ chơi dân gian. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
    ]
  },
};

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<AppTab>(AppTab.Restoration);
    const [image1, setImage1] = useState<ImageFile | null>(null);
    const [image2, setImage2] = useState<ImageFile | null>(null); // For merger
    const [selectedStyle, setSelectedStyle] = useState<Style | null>(null);
    const [gender, setGender] = useState<'girl' | 'boy'>('girl');
    const [prompt, setPrompt] = useState('');
    const [options, setOptions] = useState<ImageOptions>({
        aspectRatio: '1:1',
        enhanceTo8k: false,
    });
    const [isLoading, setIsLoading] = useState(false);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // Reset state when tab changes
    useEffect(() => {
        setImage1(null);
        setImage2(null);
        setSelectedStyle(null);
        setPrompt('');
        setResultUrl(null);
        setError(null);
    }, [activeTab]);

    // Reset selected style when gender changes
    useEffect(() => {
        setSelectedStyle(null);
    }, [gender]);


    const handleStyleSelect = (style: Style) => {
        setSelectedStyle(style);
        setResultUrl(null);
        setError(null);
    }

    const handleSubmit = async () => {
        if (activeTab === AppTab.KidsPhoto && (!image1 || !selectedStyle)) {
            setError('Vui lòng tải ảnh của bé và chọn một phong cách.');
            return;
        }
        if (activeTab === AppTab.Restoration && !image1) {
            setError('Vui lòng tải ảnh để phục chế.');
            return;
        }
        if (activeTab === AppTab.Editor && !image1) {
            setError('Vui lòng tải ảnh để chỉnh sửa.');
            return;
        }
        if (activeTab === AppTab.Merger && (!image1 || !image2)) {
            setError('Vui lòng tải lên cả hai hình ảnh để ghép.');
            return;
        }

        setIsLoading(true);
        setResultUrl(null);
        setError(null);

        try {
            let result: string | null = null;
            
            switch (activeTab) {
                case AppTab.KidsPhoto:
                    if (image1 && selectedStyle) {
                        result = await geminiService.editImage(image1.data, image1.mimeType, selectedStyle.prompt, options);
                    }
                    break;
                case AppTab.Restoration:
                    if (image1) {
                        result = await geminiService.restoreImage(image1.data, image1.mimeType, prompt, options);
                    }
                    break;
                case AppTab.Editor:
                    if (image1) {
                        result = await geminiService.editImage(image1.data, image1.mimeType, prompt, options);
                    }
                    break;
                case AppTab.Merger:
                    if (image1 && image2) {
                        result = await geminiService.mergeImages(image1, image2, prompt, options);
                    }
                    break;
            }

            if (result) {
                setResultUrl(result);
            } else {
                setError('Tạo ảnh thất bại. Vui lòng thử lại.');
            }
        } catch (e: any) {
            setError(e.message || 'Đã xảy ra lỗi không mong muốn.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const isSubmitDisabled = isLoading || 
      (activeTab === AppTab.KidsPhoto && (!image1 || !selectedStyle)) ||
      (activeTab === AppTab.Restoration && !image1) ||
      (activeTab === AppTab.Editor && !image1) ||
      (activeTab === AppTab.Merger && (!image1 || !image2));

    return (
      <div className="bg-gray-800 min-h-screen text-white">
        <Header />
        <main className="container mx-auto p-4 max-w-5xl">
          <div className="flex justify-center space-x-2 mb-6">
            <TabButton tab={AppTab.Restoration} activeTab={activeTab} setActiveTab={setActiveTab}>
              Phục Chế Ảnh
            </TabButton>
            <TabButton tab={AppTab.Editor} activeTab={activeTab} setActiveTab={setActiveTab}>
              Chỉnh Sửa
            </TabButton>
            <TabButton tab={AppTab.Merger} activeTab={activeTab} setActiveTab={setActiveTab}>
              Ghép Ảnh
            </TabButton>
            <TabButton tab={AppTab.KidsPhoto} activeTab={activeTab} setActiveTab={setActiveTab}>
              Ảnh Tết Cho Bé
            </TabButton>
          </div>
  
          <div className="bg-gray-900/50 p-6 rounded-xl shadow-2xl backdrop-blur-md border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* --- LEFT COLUMN: INPUTS --- */}
              <div className="space-y-6">
                {activeTab === AppTab.KidsPhoto && (
                  <>
                    <h3 className="text-lg font-semibold text-gray-200 mb-4 text-center">1. Chọn giới tính & Tải ảnh</h3>
                     {/* Gender Selector */}
                    <div className="flex justify-center space-x-2">
                      <button
                        onClick={() => setGender('girl')}
                        className={`px-6 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                          gender === 'girl'
                            ? 'bg-pink-500 text-white shadow-md'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        Bé Gái
                      </button>
                      <button
                        onClick={() => setGender('boy')}
                        className={`px-6 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                          gender === 'boy'
                            ? 'bg-blue-500 text-white shadow-md'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        Bé Trai
                      </button>
                    </div>

                    <ImageUploader onImageUpload={setImage1} label="Tải lên ảnh gốc" />
                    {image1 && (
                      <KidStyles 
                        styles={styles.tet[gender] || []}
                        selectedStyleId={selectedStyle?.id || null}
                        onSelectStyle={handleStyleSelect}
                      />
                    )}
                  </>
                )}
  
                {activeTab === AppTab.Restoration && (
                  <>
                    <ImageUploader onImageUpload={setImage1} label="Tải lên ảnh cần phục chế" />
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Ghi chú thêm (ví dụ: 'khôi phục màu gốc', 'làm rõ khuôn mặt')..."
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                      rows={3}
                    />
                  </>
                )}
                
                {activeTab === AppTab.Editor && (
                  <>
                    <ImageUploader onImageUpload={setImage1} label="Tải lên ảnh cần chỉnh sửa" />
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Mô tả yêu cầu chỉnh sửa của bạn..."
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                      rows={3}
                      required
                    />
                  </>
                )}
                
                {activeTab === AppTab.Merger && (
                  <div className="grid grid-cols-2 gap-4">
                    <ImageUploader onImageUpload={setImage1} label="Ảnh 1" />
                    <ImageUploader onImageUpload={setImage2} label="Ảnh 2" />
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Mô tả cách bạn muốn ghép 2 ảnh..."
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 col-span-2"
                      rows={3}
                      required
                    />
                  </div>
                )}
                  <OutputSettings
                    aspectRatio={options.aspectRatio}
                    setAspectRatio={(ratio) => setOptions(prev => ({...prev, aspectRatio: ratio}))}
                    enhanceTo8k={options.enhanceTo8k}
                    setEnhanceTo8k={(enhance) => setOptions(prev => ({...prev, enhanceTo8k: enhance}))}
                />
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitDisabled}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 text-lg shadow-lg"
                >
                    {isLoading ? 'Đang xử lý...' : 'Tạo ảnh'}
                </button>
              </div>
              
              {/* --- RIGHT COLUMN: OUTPUT --- */}
              <div className="bg-gray-800/50 rounded-lg flex items-center justify-center min-h-[400px] p-4 border border-gray-700">
                  {isLoading && <Loader />}
                  {error && <p className="text-red-400 text-center">{error}</p>}
                  {resultUrl && <ResultDisplay resultUrl={resultUrl} prompt={selectedStyle?.title || prompt} />}
                  {!isLoading && !resultUrl && !error && <p className="text-gray-500">Kết quả sẽ được hiển thị ở đây</p>}
              </div>
            </div>
          </div>
          {previewUrl && <PreviewModal imageUrl={previewUrl} onClose={() => setPreviewUrl(null)} />}
        </main>
      </div>
    );
};

export default App;
