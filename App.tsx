import React from 'react';
import { 
  BookOpen, 
  BarChart3, 
  FileText, 
  HelpCircle, 
  Search, 
  Droplets, 
  Wind, 
  FlaskConical, 
  Download, 
  Eye,
  ChevronDown,
  ChevronUp,
  CheckCircle2
} from 'lucide-react';

export interface TheoryItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string;
  category: 'mechanical' | 'biological' | 'chemical';
}

export interface ChartData {
  name: string;
  BOD: number;
  COD: number;
  pH: number;
  TSS: number;
}

export interface Document {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface QuizItem {
  id: number;
  question: string;
  answer?: string;
}

export const THEORY_DATA: TheoryItem[] = [
  {
    id: '1',
    title: 'Xử lý cơ học',
    icon: <Wind className="w-6 h-6 text-blue-400" />,
    category: 'mechanical',
    content: 'Xử lý cơ học là giai đoạn đầu tiên trong hệ thống xử lý nước thải. Mục đích chính là loại bỏ các chất rắn có kích thước lớn, rác rưởi, dầu mỡ và các hạt lơ lửng dễ lắng. Các công trình tiêu biểu bao gồm: song chắn rác, bể lắng cát, và bể lắng sơ cấp.'
  },
  {
    id: '2',
    title: 'Xử lý sinh học',
    icon: <Droplets className="w-6 h-6 text-env-green" />,
    category: 'biological',
    content: 'Xử lý sinh học dựa trên hoạt động của vi sinh vật để phân hủy các chất hữu cơ hòa tan và không hòa tan trong nước thải. Có hai loại chính: hiếu khí (Aerotank, bể lọc sinh học) và kỵ khí (UASB). Đây là giai đoạn quan trọng nhất để giảm chỉ số BOD và COD.'
  },
  {
    id: '3',
    title: 'Xử lý hóa học',
    icon: <FlaskConical className="w-6 h-6 text-purple-400" />,
    category: 'chemical',
    content: 'Xử lý hóa học sử dụng các phản ứng hóa học để loại bỏ các chất ô nhiễm. Các phương pháp phổ biến bao gồm: trung hòa pH, keo tụ tạo bông, oxy hóa khử và khử trùng bằng Clo hoặc Ozone. Thường được áp dụng cho nước thải công nghiệp chứa kim loại nặng hoặc chất độc hại.'
  }
];

export const CHART_SAMPLES: ChartData[] = [
  { name: 'Tháng 1', BOD: 250, COD: 450, pH: 7.2, TSS: 180 },
  { name: 'Tháng 2', BOD: 230, COD: 420, pH: 7.0, TSS: 160 },
  { name: 'Tháng 3', BOD: 280, COD: 500, pH: 6.8, TSS: 200 },
  { name: 'Tháng 4', BOD: 210, COD: 380, pH: 7.4, TSS: 150 },
  { name: 'Tháng 5', BOD: 190, COD: 350, pH: 7.1, TSS: 140 },
  { name: 'Tháng 6', BOD: 240, COD: 430, pH: 7.3, TSS: 170 },
];

export const DOCUMENTS: Document[] = [
  {
    id: 'd1',
    title: 'Giáo trình Xử lý nước thải - ĐH Đồng Tháp',
    description: 'Tài liệu chi tiết về các quy trình xử lý nước thải đô thị và công nghiệp.',
    url: '#'
  },
  {
    id: 'd2',
    title: 'Quy chuẩn kỹ thuật quốc gia về nước thải',
    description: 'Tổng hợp các quy chuẩn QCVN 14:2008/BTNMT và QCVN 40:2011/BTNMT.',
    url: '#'
  },
  {
    id: 'd3',
    title: 'Sổ tay vận hành bể Aerotank',
    description: 'Hướng dẫn kỹ thuật nuôi cấy vi sinh và kiểm soát thông số vận hành.',
    url: '#'
  }
];

export const QUIZ_DATA: QuizItem[] = [
  { id: 1, question: "BOD là gì?", answer: "BOD (Biochemical Oxygen Demand) là nhu cầu oxy sinh hóa, lượng oxy cần thiết để vi sinh vật oxy hóa các chất hữu cơ." },
  { id: 2, question: "COD khác BOD như thế nào?", answer: "COD (Chemical Oxygen Demand) là nhu cầu oxy hóa học, đo lường toàn bộ chất hữu cơ (cả dễ và khó phân hủy) bằng tác nhân hóa học mạnh, thường có giá trị cao hơn BOD." },
  { id: 3, question: "pH ảnh hưởng gì đến xử lý nước?", answer: "pH ảnh hưởng trực tiếp đến hoạt động của vi sinh vật và hiệu quả của quá trình keo tụ tạo bông." },
  { id: 4, question: "Xử lý sinh học là gì?", answer: "Là quá trình sử dụng vi sinh vật để chuyển hóa các chất ô nhiễm hữu cơ thành các chất vô cơ đơn giản hoặc sinh khối." },
  { id: 5, question: "Vi sinh vật có vai trò gì?", answer: "Vi sinh vật đóng vai trò là tác nhân chính phân hủy chất hữu cơ trong các bể xử lý sinh học." },
  { id: 6, question: "Bể Aerotank dùng để làm gì?", answer: "Bể Aerotank là bể xử lý sinh học hiếu khí, nơi vi sinh vật lơ lửng (bùn hoạt tính) phân hủy chất hữu cơ dưới sự cung cấp oxy liên tục." },
  { id: 7, question: "TSS là gì?", answer: "TSS (Total Suspended Solids) là tổng chất rắn lơ lửng trong nước, có thể loại bỏ bằng phương pháp lắng hoặc lọc." },
  { id: 8, question: "Quá trình lắng diễn ra như thế nào?", answer: "Dưới tác dụng của trọng lực, các hạt có tỷ trọng lớn hơn nước sẽ lắng xuống đáy bể." },
  { id: 9, question: "Xử lý hóa học gồm những gì?", answer: "Bao gồm keo tụ tạo bông, trung hòa, oxy hóa khử, kết tủa và khử trùng." },
  { id: 10, question: "Nước thải sinh hoạt có đặc điểm gì?", answer: "Chứa nhiều chất hữu cơ dễ phân hủy sinh học (BOD cao), các hợp chất Nitơ, Photpho và các vi sinh vật gây bệnh." },
];
