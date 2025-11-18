
import React, { useState } from 'react';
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
      { id: 'tet-boy-aothe', title: 'Bé trai áo the – Thư sinh', prompt: 'Chỉnh sửa ảnh bé trai mặc áo the, đầu đội khăn xếp như một thư sinh nho nhã ngày Tết xưa, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-boy-banhchung', title: 'Bé bên bánh chưng mini', prompt: 'Tạo hình ảnh bé trai đang ngồi gói hoặc ngồi bên cạnh những chiếc bánh chưng, bánh tét mini xinh xắn, không khí ấm cúng, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-boy-aogam', title: 'Bé 1 tuổi – áo gấm mềm', prompt: 'Chỉnh sửa ảnh cho bé trai khoảng 1 tuổi mặc một bộ áo gấm mềm mại, sang trọng, bối cảnh là trong nhà ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-boy-lansurong', title: 'Bé và Lân Sư Rồng', prompt: 'Tạo hình ảnh bé trai đang hào hứng xem hoặc chơi đùa cùng đội múa lân sư rồng đầy màu sắc trong ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-boy-caudoi', title: 'Bé cầm câu đối đỏ', prompt: 'Chỉnh sửa ảnh bé trai mặc áo dài, tay cầm câu đối đỏ chúc Tết, phông nền là nhà cửa trang hoàng ngày Tết, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      { id: 'tet-boy-giadinh', title: 'Bé Tết gia đình', prompt: 'Chỉnh sửa ảnh, thêm các yếu tố gia đình ngày Tết như ông bà, cha mẹ (không cần rõ mặt) đang quây quần bên bé trai, không khí ấm áp, giữ nguyên khuôn mặt và biểu cảm của bé.' },
      // New Tet Backgrounds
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
  noel: {
    girl: [
        { id: 'noel-girl-congchua', title: 'Công chúa tuyết', prompt: 'Biến bé gái thành một công chúa tuyết lộng lẫy, mặc váy trắng lấp lánh, xung quanh là khung cảnh mùa đông thần tiên với tuyết rơi, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-girl-santa', title: 'Phụ tá Santa nhí', prompt: 'Chỉnh sửa ảnh bé gái mặc trang phục của một phụ tá Santa, đang vui vẻ trong xưởng đồ chơi của ông già Noel, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-girl-quatang', title: 'Bé bên hộp quà Noel', prompt: 'Tạo hình ảnh bé gái đang tò mò, vui sướng bên cạnh một chồng quà Giáng sinh được gói đẹp mắt, cạnh cây thông Noel, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-girl-thienthan', title: 'Thiên thần Giáng sinh', prompt: 'Chỉnh sửa ảnh bé gái với đôi cánh thiên thần nhỏ, mặc đồ trắng, trong một khung cảnh Giáng sinh ấm áp với nến và ánh đèn vàng, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-girl-losuoi', title: 'Ấm áp bên lò sưởi', prompt: 'Tạo hình ảnh bé gái mặc đồ ngủ Giáng sinh, ngồi ấm áp trên tấm thảm trước lò sưởi đang cháy, tay cầm ly cacao nóng, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        // New Noel Backgrounds
        { id: 'noel-girl-bg-northpole', title: 'Làng Bắc Cực', prompt: 'Ghép ảnh của bé gái vào phông nền một ngôi làng Bắc Cực với tuyết trắng, nhà gỗ nhỏ và đèn lung linh. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-santahouse', title: 'Nhà ông già Noel', prompt: 'Ghép ảnh của bé gái vào phông nền bên trong nhà của ông già Noel với cây thông, hộp quà và lò sưởi ấm áp. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-workshop', title: 'Xưởng đồ chơi Santa', prompt: 'Ghép ảnh của bé gái vào phông nền xưởng đồ chơi của Santa với các yêu tinh elf đang làm việc. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-sleigh', title: 'Xe trượt tuyết', prompt: 'Ghép ảnh của bé gái vào phông nền đang ngồi trong xe trượt tuyết của ông già Noel được kéo bởi tuần lộc. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-bigtree', title: 'Cây thông khổng lồ', prompt: 'Ghép ảnh của bé gái vào phông nền bên cạnh một cây thông Noel khổng lồ với đài quà tặng xếp tầng. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-snowpath', title: 'Con đường tuyết rơi', prompt: 'Ghép ảnh của bé gái vào phông nền trên một con đường có tuyết rơi nhẹ với những chiếc đèn Giáng sinh treo hai bên. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-icecastle', title: 'Lâu đài băng tuyết', prompt: 'Ghép ảnh của bé gái vào phông nền trong một lâu đài băng tuyết phong cách Frozen. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-pineforest', title: 'Cánh rừng thông mùa đông', prompt: 'Ghép ảnh của bé gái vào phông nền trong một cánh rừng thông mùa đông với ánh sáng fairy light huyền ảo. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-walldecor', title: 'Bức tường Noel', prompt: 'Ghép ảnh của bé gái vào phông nền trước một bức tường được trang trí Giáng sinh với vòng nguyệt quế, tất len và hộp quà. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-girl-bg-market', title: 'Chợ Giáng sinh', prompt: 'Ghép ảnh của bé gái vào phông nền tại một khu chợ Giáng sinh cổ tích với các gian hàng bánh kẹo và đồ chơi. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
    ],
    boy: [
        { id: 'noel-boy-santa', title: 'Ông già Noel nhí', prompt: 'Chỉnh sửa ảnh bé trai mặc trang phục ông già Noel, đội mũ đỏ, đeo bộ râu giả đáng yêu, xung quanh là khung cảnh tuyết trắng, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-boy-tuanloc', title: 'Chú tuần lộc nhỏ', prompt: 'Biến bé trai thành một chú tuần lộc đáng yêu với sừng và mũi đỏ, trong một khu rừng thông mùa đông, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-boy-nguoituyet', title: 'Bé và người tuyết', prompt: 'Tạo hình ảnh bé trai đang vui vẻ nặn hoặc chơi đùa cùng một người tuyết thân thiện, đội mũ và quàng khăn len, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-boy-tauhoa', title: 'Trên chuyến tàu Giáng sinh', prompt: 'Ghép ảnh bé trai vào khung cảnh bên trong một toa tàu hơi nước cổ điển được trang trí Giáng sinh, nhìn ra ngoài cửa sổ thấy cảnh tuyết rơi, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        { id: 'noel-boy-xmas-tree', title: 'Trang trí cây thông', prompt: 'Chỉnh sửa ảnh bé trai đang hào hứng treo đồ trang trí lên cây thông Noel lộng lẫy, không khí gia đình ấm cúng, giữ nguyên khuôn mặt và biểu cảm của bé.' },
        // New Noel Backgrounds
        { id: 'noel-boy-bg-northpole', title: 'Làng Bắc Cực', prompt: 'Ghép ảnh của bé trai vào phông nền một ngôi làng Bắc Cực với tuyết trắng, nhà gỗ nhỏ và đèn lung linh. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-santahouse', title: 'Nhà ông già Noel', prompt: 'Ghép ảnh của bé trai vào phông nền bên trong nhà của ông già Noel với cây thông, hộp quà và lò sưởi ấm áp. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-workshop', title: 'Xưởng đồ chơi Santa', prompt: 'Ghép ảnh của bé trai vào phông nền xưởng đồ chơi của Santa với các yêu tinh elf đang làm việc. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-sleigh', title: 'Xe trượt tuyết', prompt: 'Ghép ảnh của bé trai vào phông nền đang ngồi trong xe trượt tuyết của ông già Noel được kéo bởi tuần lộc. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-bigtree', title: 'Cây thông khổng lồ', prompt: 'Ghép ảnh của bé trai vào phông nền bên cạnh một cây thông Noel khổng lồ với đài quà tặng xếp tầng. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-snowpath', title: 'Con đường tuyết rơi', prompt: 'Ghép ảnh của bé trai vào phông nền trên một con đường có tuyết rơi nhẹ với những chiếc đèn Giáng sinh treo hai bên. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-icecastle', title: 'Lâu đài băng tuyết', prompt: 'Ghép ảnh của bé trai vào phông nền trong một lâu đài băng tuyết. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-pineforest', title: 'Cánh rừng thông mùa đông', prompt: 'Ghép ảnh của bé trai vào phông nền trong một cánh rừng thông mùa đông với ánh sáng fairy light huyền ảo. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-walldecor', title: 'Bức tường Noel', prompt: 'Ghép ảnh của bé trai vào phông nền trước một bức tường được trang trí Giáng sinh với vòng nguyệt quế, tất len và hộp quà. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
        { id: 'noel-boy-bg-market', title: 'Chợ Giáng sinh', prompt: 'Ghép ảnh của bé trai vào phông nền tại một khu chợ Giáng sinh cổ tích với các gian hàng bánh kẹo và đồ chơi. Yêu cầu cốt lõi và quan trọng nhất: Giữ nguyên tuyệt đối người của bé. Không được thay đổi bất kỳ đặc điểm nào trên khuôn mặt (mắt, mũi, miệng), biểu cảm, tóc, hay tư thế của bé. Mô hình chỉ được phép thay đổi hậu cảnh phía sau. Sau đó, hãy điều chỉnh ánh sáng và màu sắc để hình ảnh trông thật và hài hòa.' },
    ]
  }
};
// --- END DATA ---


const tabDisplayNames: Record<AppTab, string> = {
  [AppTab.Restoration]: 'Phục chế ảnh',
  [AppTab.Editor]: 'Chỉnh sửa',
  [AppTab.Merger]: 'Ghép ảnh',
  [AppTab.KidsPhoto]: 'Ảnh Cho Bé',
};

const tabOrder: AppTab[] = [AppTab.Restoration, AppTab.Editor, AppTab.Merger, AppTab.KidsPhoto];

type Theme = 'tet' | 'noel';
type Gender = 'girl' | 'boy';

function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.Restoration);
  const [prompt, setPrompt] = useState('');
  const [editPrompt, setEditPrompt] = useState('');
  const [image1, setImage1] = useState<ImageFile | null>(null);
  const [image2, setImage2] = useState<ImageFile | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  // State for KidsPhoto tab
  const [selectedTheme, setSelectedTheme] = useState<Theme>('tet');
  const [selectedGender, setSelectedGender] = useState<Gender>('girl');
  const [selectedKidStyle, setSelectedKidStyle] = useState<Style | null>(null);


  const [imageOptions, setImageOptions] = useState<ImageOptions>({
    aspectRatio: '1:1',
    enhanceTo8k: false,
  });

  const handleReset = () => {
    setPrompt('');
    setEditPrompt('');
    setImage1(null);
    setImage2(null);
    setResult(null);
    setError(null);
    setLoading(false);
    setSelectedKidStyle(null);
    setSelectedTheme('tet');
    setSelectedGender('girl');
  };

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    handleReset();
  };

  const isSubmitDisabled = () => {
    if (loading) return true;
    switch (activeTab) {
      case AppTab.KidsPhoto:
        return !image1 || !selectedKidStyle;
      case AppTab.Editor:
        return !image1 || !prompt.trim();
      case AppTab.Restoration:
        return !image1;
      case AppTab.Merger:
        return !image1 || !image2 || !prompt.trim();
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    if (isSubmitDisabled()) return;

    setLoading(true);
    setResult(null);
    setError(null);
    
    try {
      let generatedResult: string | null = null;
      const options: ImageOptions = {
        aspectRatio: imageOptions.aspectRatio,
        enhanceTo8k: imageOptions.enhanceTo8k,
      };

      switch (activeTab) {
        case AppTab.KidsPhoto:
          if (image1 && selectedKidStyle) {
            generatedResult = await geminiService.editImage(image1.data, image1.mimeType, selectedKidStyle.prompt, options);
          }
          break;
        case AppTab.Restoration:
          if (image1) {
            generatedResult = await geminiService.restoreImage(image1.data, image1.mimeType, prompt, options);
          }
          break;
        case AppTab.Editor:
          if (image1) {
            generatedResult = await geminiService.editImage(image1.data, image1.mimeType, prompt, options);
          }
          break;
        case AppTab.Merger:
          if (image1 && image2) {
            generatedResult = await geminiService.mergeImages(image1, image2, prompt, options);
          }
          break;
      }

      if (generatedResult) {
        setResult(generatedResult);
      } else {
        throw new Error('Không thể tạo kết quả. Vui lòng thử lại.');
      }
    } catch (e: any) {
      setError(e.message || 'Đã xảy ra lỗi không mong muốn.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditResult = async () => {
    if (!result || !editPrompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
        const matches = result.match(/^data:(image\/[a-z]+);base64,(.*)$/);
        if (!matches || matches.length !== 3) {
            throw new Error('Định dạng ảnh kết quả không hợp lệ.');
        }
        const mimeType = matches[1];
        const imageData = matches[2];

        const options: ImageOptions = {
            aspectRatio: imageOptions.aspectRatio,
            enhanceTo8k: imageOptions.enhanceTo8k,
        };

        const newResult = await geminiService.editImage(imageData, mimeType, editPrompt, options);

        if (newResult) {
            setResult(newResult);
            setEditPrompt('');
        } else {
            throw new Error('Không thể tạo kết quả. Vui lòng thử lại.');
        }
    } catch (e: any) {
        setError(e.message || 'Đã xảy ra lỗi không mong muốn khi chỉnh sửa.');
    } finally {
        setLoading(false);
    }
  };

  const renderInputs = () => {
    switch (activeTab) {
      case AppTab.KidsPhoto:
        return (
          <>
            <p className="text-center text-gray-400 mb-4">Ảnh lễ hội dễ thương – dành riêng cho bé yêu</p>
            <ImageUploader onImageUpload={setImage1} label="1. Tải ảnh của bé" />
          </>
        );
      case AppTab.Restoration:
      case AppTab.Editor:
        return <ImageUploader onImageUpload={setImage1} label="Tải ảnh gốc" />;
      case AppTab.Merger:
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ImageUploader onImageUpload={setImage1} label="Tải ảnh 1" />
            <ImageUploader onImageUpload={setImage2} label="Tải ảnh 2" />
          </div>
        );
      default:
        return null;
    }
  };
  
  const getPromptPlaceholder = () => {
    switch (activeTab) {
      case AppTab.Restoration:
        return "Thêm ghi chú nếu cần (ví dụ: 'khôi phục màu sắc gốc', 'xóa vết xước ở góc trái')...";
      case AppTab.Merger:
        return "Mô tả cách bạn muốn ghép hai ảnh lại với nhau...";
      default:
        return "Mô tả những thay đổi bạn muốn, ví dụ: 'thêm một chiếc mũ cao bồi'...";
    }
  };
  
  const renderControls = () => {
    if (activeTab === AppTab.KidsPhoto) {
      return (
        <div className="mt-6 border-t border-gray-700 pt-6 space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-gray-200 mb-4 text-center">1. Chọn chủ đề & giới tính</h3>
                <div className="flex justify-center gap-4 mb-4">
                    {(['tet', 'noel'] as Theme[]).map(theme => (
                        <button key={theme} onClick={() => { setSelectedTheme(theme); setSelectedKidStyle(null); }}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all ${selectedTheme === theme ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                            {theme === 'tet' ? 'Tết' : 'Noel'}
                        </button>
                    ))}
                </div>
                <div className="flex justify-center gap-4">
                    {(['girl', 'boy'] as Gender[]).map(gender => (
                        <button key={gender} onClick={() => { setSelectedGender(gender); setSelectedKidStyle(null); }}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all ${selectedGender === gender ? 'bg-pink-500 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                            {gender === 'girl' ? 'Bé Gái' : 'Bé Trai'}
                        </button>
                    ))}
                </div>
            </div>
            <KidStyles
              styles={styles[selectedTheme][selectedGender]}
              selectedStyleId={selectedKidStyle?.id || null}
              onSelectStyle={setSelectedKidStyle}
            />
        </div>
      );
    }

    return (
      <div className="mt-6 border-t border-gray-700 pt-6 space-y-6">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
            Yêu cầu của bạn {activeTab === AppTab.Restoration && <span className="text-gray-400 text-xs">(không bắt buộc)</span>}
          </label>
          <textarea
            id="prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={getPromptPlaceholder()}
            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          />
        </div>

        <OutputSettings 
            aspectRatio={imageOptions.aspectRatio}
            setAspectRatio={(ratio) => setImageOptions(prev => ({ ...prev, aspectRatio: ratio }))}
            enhanceTo8k={imageOptions.enhanceTo8k}
            setEnhanceTo8k={(enhance) => setImageOptions(prev => ({ ...prev, enhanceTo8k: enhance }))}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-800 text-white font-sans">
      <Header />
      <main className="max-w-7xl mx-auto p-4">
        <div className="bg-gray-900/50 p-4 sm:p-6 rounded-lg shadow-2xl backdrop-blur-md">
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {tabOrder.map((tabKey) => (
              <TabButton
                key={tabKey}
                tab={tabKey}
                activeTab={activeTab}
                setActiveTab={handleTabChange}
              >
                {tabDisplayNames[tabKey]}
              </TabButton>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Left Column: Original Image(s) */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-center text-gray-300">
                {activeTab === AppTab.KidsPhoto ? 'Ảnh Của Bé' : 'Ảnh Gốc'}
              </h2>
              {renderInputs()}
            </div>

            {/* Right Column: Result Image */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-center text-gray-300">Kết Quả</h2>
              <div className="w-full min-h-[320px] bg-gray-700/20 border-2 border-gray-600 border-dashed rounded-lg flex items-center justify-center p-2">
                {loading ? (
                  <Loader />
                ) : result ? (
                  <ResultDisplay 
                    resultUrl={result} 
                    prompt={prompt || editPrompt || selectedKidStyle?.title || 'ket_qua'}
                  />
                ) : (
                  <div className="text-center text-gray-500">
                     <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                     <p className="mt-2 text-sm">Kết quả của bạn sẽ được hiển thị ở đây</p>
                  </div>
                )}
              </div>
              {result && !loading && (
                <div className="mt-4 pt-4 border-t border-gray-700 space-y-4">
                    <div>
                        <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-300 mb-2">
                            Chỉnh sửa ảnh kết quả
                        </label>
                        <textarea
                            id="edit-prompt"
                            rows={2}
                            value={editPrompt}
                            onChange={(e) => setEditPrompt(e.target.value)}
                            placeholder="Tiếp tục mô tả thay đổi của bạn, ví dụ: 'làm cho tóc màu xanh'..."
                            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                        />
                    </div>
                    <button
                        onClick={handleEditResult}
                        disabled={!editPrompt.trim()}
                        className="w-full bg-teal-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-teal-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                        Áp dụng chỉnh sửa
                    </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Bottom Controls Section */}
          {renderControls()}

          <div className="mt-6 pt-6 border-t border-gray-700">
            <button
              onClick={handleSubmit}
              disabled={isSubmitDisabled()}
              className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  AI đang xử lý...
                </>
              ) : "Tạo ngay"}
            </button>
          </div>
            
          {error && <p className="text-red-400 text-center bg-red-900/30 p-3 rounded-lg mt-4">{error}</p>}
        </div>
      </main>
      <PreviewModal imageUrl={previewImage} onClose={() => setPreviewImage(null)} />
    </div>
  );
}

export default App;
