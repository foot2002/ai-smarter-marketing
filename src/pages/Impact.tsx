import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  Scissors,
  UtensilsCrossed,
  Stethoscope,
  Dumbbell,
  TrendingUp,
  Clock,
  BarChart3,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Impact = () => {
  const navigate = useNavigate();
  const handleContact = () => navigate("/#contact-section");

  const beforeAfter = [
    { before: "월 1회 블로그 작성", after: "주 3회 자동 포스팅" },
    { before: "불규칙한 SNS 관리", after: "리뷰 기반 스토리텔링 콘텐츠" },
    { before: "광고 카피 고민", after: "AI 기반 맞춤 광고 문구 생성" },
  ];

  const industries = [
    { icon: Coffee, name: "카페", desc: "시그니처 메뉴와 분위기를 리뷰에서 추출해 감성 콘텐츠를 자동 생성합니다." },
    { icon: Scissors, name: "미용실", desc: "시술 후기와 스타일 키워드를 분석해 Before/After 콘텐츠를 만듭니다." },
    { icon: UtensilsCrossed, name: "음식점", desc: "인기 메뉴와 맛 표현을 리뷰에서 뽑아 맛집 블로그를 자동 작성합니다." },
    { icon: Stethoscope, name: "병원 · 클리닉", desc: "시술 만족도와 서비스 키워드를 기반으로 신뢰감 있는 콘텐츠를 생성합니다." },
    { icon: Dumbbell, name: "헬스장 · 필라테스", desc: "회원 후기에서 동기 부여 요소를 추출해 SNS 콘텐츠로 변환합니다." },
  ];

  const metrics = [
    { icon: Clock, value: "90%", label: "콘텐츠 제작 시간 절감" },
    { icon: BarChart3, value: "3배", label: "콘텐츠 생산량 증가" },
    { icon: Search, value: "2.5배", label: "검색 노출 증가" },
  ];

  return (
    <main className="pt-28 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">도입 효과</h1>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
          AI SMater를 도입한 사장님들의 실제 변화를 확인해 보세요.
        </p>

        {/* Before & After */}
        <h2 className="text-2xl font-bold text-center mb-8">Before → After</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
          {beforeAfter.map((item, i) => (
            <Card key={i} className="overflow-hidden border-none shadow-md">
              <CardContent className="p-0">
                <div className="bg-destructive/5 p-5">
                  <span className="text-xs font-semibold text-destructive uppercase">Before</span>
                  <p className="text-sm mt-1 text-muted-foreground">{item.before}</p>
                </div>
                <div className="flex justify-center py-2">
                  <ArrowRight className="h-4 w-4 text-primary rotate-90" />
                </div>
                <div className="bg-primary/5 p-5">
                  <span className="text-xs font-semibold text-primary uppercase">After</span>
                  <p className="text-sm mt-1 font-medium">{item.after}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Industry Use Cases */}
        <h2 className="text-2xl font-bold text-center mb-8">업종별 활용 사례</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {industries.map((ind, i) => (
            <Card key={i} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <ind.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{ind.name}</h3>
                <p className="text-sm text-muted-foreground">{ind.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Data Metrics */}
        <h2 className="text-2xl font-bold text-center mb-8">데이터로 증명하는 효과</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-8 mb-20">
          {metrics.map((m, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <m.icon className="h-7 w-7 text-primary" />
              </div>
              <p className="text-4xl font-extrabold text-primary">{m.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Button size="lg" className="text-lg px-8 py-6" onClick={handleContact}>
            문의하기
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Impact;
