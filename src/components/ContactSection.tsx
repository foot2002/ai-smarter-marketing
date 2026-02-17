import { useState, useRef, useEffect } from "react";
import { Mail, FileText, MessageCircle, Send, ChevronLeft, MoreHorizontal } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const COMPANY_EMAIL = "contact@aismater.com";

const INQUIRY_CATEGORIES = [
  { value: "intro", label: "도입문의" },
  { value: "pricing", label: "가격문의" },
  { value: "partnership", label: "제휴문의" },
  { value: "ad", label: "광고문의" },
  { value: "etc", label: "기타" },
] as const;

const KAKAO_YELLOW = "#FAE100";
const KAKAO_CHAT_BG = "#ABC1D1";
const KAKAO_BUBBLE_ME = "#FAE100";
const KAKAO_BUBBLE_OTHER = "#FFFFFF";

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
}

const formatChatTime = () => {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const ampm = h >= 12 ? "오후" : "오전";
  const h12 = h % 12 || 12;
  return `${ampm} ${h12}:${m.toString().padStart(2, "0")}`;
};

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [googleFormModalOpen, setGoogleFormModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [gfCategory, setGfCategory] = useState<string>("");
  const [gfName, setGfName] = useState("");
  const [gfCompanyName, setGfCompanyName] = useState("");
  const [gfPhone, setGfPhone] = useState("");
  const [gfEmail, setGfEmail] = useState("");
  const [gfMessage, setGfMessage] = useState("");

  const [kakaoChatOpen, setKakaoChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const resetForm = () => {
    setName("");
    setCompanyName("");
    setPhone("");
    setReplyEmail("");
    setSubject("");
    setMessage("");
  };

  const resetGoogleForm = () => {
    setGfCategory("");
    setGfName("");
    setGfCompanyName("");
    setGfPhone("");
    setGfEmail("");
    setGfMessage("");
  };

  const handleOpenEmailModal = (e: React.MouseEvent) => {
    e.preventDefault();
    setEmailModalOpen(true);
  };

  const handleOpenGoogleFormModal = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setGoogleFormModalOpen(true);
  };

  const handleOpenKakaoChat = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setKakaoChatOpen(true);
    if (chatMessages.length === 0) {
      setChatMessages([
        {
          id: "welcome",
          text: "안녕하세요! AI SMater 상담입니다. 궁금한 점을 편하게 남겨 주세요.",
          isUser: false,
          time: formatChatTime(),
        },
      ]);
    }
  };

  useEffect(() => {
    chatScrollRef.current?.scrollTo({ top: chatScrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chatMessages]);

  const sendChatMessage = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      text: trimmed,
      isUser: true,
      time: formatChatTime(),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    const botReplies = [
      "문의 감사합니다. 담당자가 확인 후 빠르게 연락드리겠습니다.",
      "네, 알겠습니다. 내용 확인했어요.",
      "추가로 궁금하신 점이 있으시면 말씀해 주세요.",
    ];
    const botText = botReplies[Math.floor(Math.random() * botReplies.length)];
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          text: botText,
          isUser: false,
          time: formatChatTime(),
        },
      ]);
    }, 800);
  };

  const handleChatKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  };

  const handleSendEmail = () => {
    const body = [
      message.trim(),
      "",
      "---",
      `이름: ${name || "(미입력)"}`,
      `회사명: ${companyName || "(미입력)"}`,
      `전화번호/연락처: ${phone || "(미입력)"}`,
      `회신 이메일: ${replyEmail || "(미입력)"}`,
    ].join("\n");
    const mailtoUrl = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject || "문의합니다")}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setEmailModalOpen(false);
    resetForm();
  };

  const handleSubmitGoogleForm = () => {
    const categoryLabel = (INQUIRY_CATEGORIES.find((c) => c.value === gfCategory)?.label ?? gfCategory) || "(미선택)";
    const body = [
      gfMessage.trim(),
      "",
      "---",
      `문의분류: ${categoryLabel}`,
      `이름: ${gfName || "(미입력)"}`,
      `회사명: ${gfCompanyName || "(미입력)"}`,
      `전화번호/연락처: ${gfPhone || "(미입력)"}`,
      `이메일: ${gfEmail || "(미입력)"}`,
    ].join("\n");
    const mailtoUrl = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`[문의] ${categoryLabel}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setGoogleFormModalOpen(false);
    resetGoogleForm();
  };

  const ctaItems = [
    {
      icon: Mail,
      title: "이메일 문의",
      desc: COMPANY_EMAIL,
      isEmail: true,
    },
    {
      icon: FileText,
      title: "Google Form 문의",
      desc: "간편 문의서 작성",
      href: "https://forms.gle/example",
      target: "_blank",
      isGoogleForm: true,
    },
    {
      icon: MessageCircle,
      title: "카카오 오픈채팅",
      desc: "실시간 상담 시작",
      isKakaoChat: true,
    },
  ];

  return (
    <>
      <section ref={ref} id="contact-section" className={`py-20 bg-primary text-primary-foreground scroll-animate ${isVisible ? "visible" : ""}`}>
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        AI SMater로 리뷰를 매출로 바꿔보세요.
      </h2>
      <p className="text-primary-foreground/80 mb-10 max-w-xl mx-auto">
        지금 바로 상담을 시작하세요. 편한 방법으로 문의해 주시면 빠르게 답변드리겠습니다.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {ctaItems.map((item, i) =>
              item.isEmail ? (
                <button
                  key={i}
                  type="button"
                  onClick={handleOpenEmailModal}
                  className={`flex flex-col items-center gap-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 p-6 hover:bg-primary-foreground/20 transition-colors scroll-animate ${isVisible ? "visible" : ""} w-full cursor-pointer text-inherit`}
                  style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
                >
                  <item.icon className="h-8 w-8" />
                  <span className="font-semibold text-lg">{item.title}</span>
                  <span className="text-sm text-primary-foreground/70">{item.desc}</span>
                </button>
              ) : "isGoogleForm" in item && item.isGoogleForm ? (
                <button
                  key={i}
                  type="button"
                  onClick={handleOpenGoogleFormModal}
                  className={`flex flex-col items-center gap-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 p-6 hover:bg-primary-foreground/20 transition-colors scroll-animate ${isVisible ? "visible" : ""} w-full cursor-pointer text-inherit`}
                  style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
                >
                  <item.icon className="h-8 w-8" />
                  <span className="font-semibold text-lg">{item.title}</span>
                  <span className="text-sm text-primary-foreground/70">{item.desc}</span>
                </button>
              ) : "isKakaoChat" in item && item.isKakaoChat ? (
                <button
                  key={i}
                  type="button"
                  onClick={handleOpenKakaoChat}
                  className={`flex flex-col items-center gap-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 p-6 hover:bg-primary-foreground/20 transition-colors scroll-animate ${isVisible ? "visible" : ""} w-full cursor-pointer text-inherit`}
                  style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
                >
                  <item.icon className="h-8 w-8" />
                  <span className="font-semibold text-lg">{item.title}</span>
                  <span className="text-sm text-primary-foreground/70">{item.desc}</span>
                </button>
              ) : (
                <a
                  key={i}
                  href={item.href}
                  target={item.target}
                  rel={item.target ? "noopener noreferrer" : undefined}
                  className={`flex flex-col items-center gap-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 p-6 hover:bg-primary-foreground/20 transition-colors scroll-animate ${isVisible ? "visible" : ""}`}
                  style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
                >
                  <item.icon className="h-8 w-8" />
                  <span className="font-semibold text-lg">{item.title}</span>
                  <span className="text-sm text-primary-foreground/70">{item.desc}</span>
                </a>
              )
            )}
          </div>
        </div>
      </section>

      <Dialog open={emailModalOpen} onOpenChange={setEmailModalOpen}>
        <DialogContent className="sm:max-w-md" onPointerDownOutside={() => resetForm()} onEscapeKeyDown={() => resetForm()}>
          <DialogHeader>
            <DialogTitle>이메일 문의</DialogTitle>
            <DialogDescription>
              내용을 작성하시면 우리 회사 이메일({COMPANY_EMAIL})로 전송됩니다. 작성 후 보내기를 누르면 메일 앱이 열립니다.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="grid gap-2">
              <Label htmlFor="contact-name">이름</Label>
              <Input
                id="contact-name"
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-company">회사명</Label>
              <Input
                id="contact-company"
                placeholder="(주)회사명"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-phone">전화번호 / 연락처</Label>
              <Input
                id="contact-phone"
                type="tel"
                placeholder="010-1234-5678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-email">회신 받을 이메일</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="your@email.com"
                value={replyEmail}
                onChange={(e) => setReplyEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-subject">제목</Label>
              <Input
                id="contact-subject"
                placeholder="문의 제목"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-message">문의 내용</Label>
              <Textarea
                id="contact-message"
                placeholder="문의 내용을 입력해 주세요."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="resize-none"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setEmailModalOpen(false)}>
              취소
            </Button>
            <Button type="button" onClick={handleSendEmail}>
              이메일 앱으로 보내기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Google Form 스타일 모달 */}
      <Dialog open={googleFormModalOpen} onOpenChange={setGoogleFormModalOpen}>
        <DialogContent
          className="p-0 gap-0 sm:max-w-[640px] max-h-[90vh] overflow-hidden flex flex-col border-0 bg-transparent shadow-none"
          onPointerDownOutside={() => resetGoogleForm()}
          onEscapeKeyDown={() => resetGoogleForm()}
        >
          <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col max-h-[90vh]">
            {/* 구글 폼 상단 컬러 바 */}
            <div className="h-2 bg-[#673ab7]" aria-hidden />
            <div className="flex-1 overflow-y-auto">
              {/* 헤더 영역 - 구글 폼 제목/설명 스타일 */}
              <div className="pt-8 pb-2 px-6 border-b border-gray-200">
                <h2 className="text-[28px] font-normal text-gray-900 pt-2">
                  문의하기
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  아래 항목을 작성해 주시면 빠르게 연락드리겠습니다.
                </p>
              </div>

              <div className="px-6 py-6 space-y-6">
                {/* 문의분류 - 단일 선택 (라디오) */}
                <div className="space-y-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-base text-gray-900">문의분류</span>
                    <span className="text-red-500 text-sm">*</span>
                  </div>
                  <div className="space-y-2 pl-1">
                    {INQUIRY_CATEGORIES.map((opt) => (
                      <label
                        key={opt.value}
                        className="flex items-center gap-3 cursor-pointer py-1"
                      >
                        <input
                          type="radio"
                          name="inquiry-category"
                          value={opt.value}
                          checked={gfCategory === opt.value}
                          onChange={() => setGfCategory(opt.value)}
                          className="w-4 h-4 text-[#673ab7] border-gray-300 focus:ring-[#673ab7]"
                        />
                        <span className="text-sm text-gray-700">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 이름 - 짧은 답변 (밑줄 스타일) */}
                <div className="space-y-1">
                  <div className="flex items-baseline gap-1">
                    <span className="text-base text-gray-900">이름</span>
                  </div>
                  <input
                    type="text"
                    placeholder="답변"
                    value={gfName}
                    onChange={(e) => setGfName(e.target.value)}
                    className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-sm placeholder:text-gray-400 focus:border-[#673ab7] focus:ring-0 focus:outline-none"
                  />
                </div>

                {/* 회사명 */}
                <div className="space-y-1">
                  <span className="text-base text-gray-900">회사명</span>
                  <input
                    type="text"
                    placeholder="답변"
                    value={gfCompanyName}
                    onChange={(e) => setGfCompanyName(e.target.value)}
                    className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-sm placeholder:text-gray-400 focus:border-[#673ab7] focus:ring-0 focus:outline-none"
                  />
                </div>

                {/* 전화번호 / 연락처 */}
                <div className="space-y-1">
                  <span className="text-base text-gray-900">전화번호 / 연락처</span>
                  <input
                    type="tel"
                    placeholder="답변"
                    value={gfPhone}
                    onChange={(e) => setGfPhone(e.target.value)}
                    className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-sm placeholder:text-gray-400 focus:border-[#673ab7] focus:ring-0 focus:outline-none"
                  />
                </div>

                {/* 이메일 */}
                <div className="space-y-1">
                  <span className="text-base text-gray-900">이메일</span>
                  <input
                    type="email"
                    placeholder="답변"
                    value={gfEmail}
                    onChange={(e) => setGfEmail(e.target.value)}
                    className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-sm placeholder:text-gray-400 focus:border-[#673ab7] focus:ring-0 focus:outline-none"
                  />
                </div>

                {/* 문의 내용 - 단락 (긴 답변) */}
                <div className="space-y-1">
                  <span className="text-base text-gray-900">문의 내용</span>
                  <textarea
                    placeholder="답변"
                    value={gfMessage}
                    onChange={(e) => setGfMessage(e.target.value)}
                    rows={4}
                    className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:border-[#673ab7] focus:ring-1 focus:ring-[#673ab7] focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* 푸터 - 제출 버튼 (구글 폼 스타일) */}
              <div className="px-6 py-6 border-t border-gray-200 flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setGoogleFormModalOpen(false)}
                  className="rounded-full border-gray-300 text-gray-700"
                >
                  취소
                </Button>
                <Button
                  type="button"
                  onClick={handleSubmitGoogleForm}
                  className="bg-[#673ab7] hover:bg-[#5e35b1] text-white rounded-full px-6"
                >
                  제출
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 카카오톡 스타일 채팅창 */}
      <Dialog open={kakaoChatOpen} onOpenChange={setKakaoChatOpen}>
        <DialogContent
          className="p-0 gap-0 w-[100vw] max-w-[420px] h-[85vh] max-h-[700px] overflow-hidden flex flex-col border-0 rounded-t-2xl sm:rounded-2xl shadow-2xl"
          onInteractOutside={(e) => e.preventDefault()}
        >
          {/* 카카오톡 헤더 */}
          <div
            className="flex items-center justify-between px-4 py-3 shrink-0 text-gray-900"
            style={{ backgroundColor: KAKAO_YELLOW }}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setKakaoChatOpen(false)}
                className="p-1 -ml-1 rounded-full hover:bg-black/10"
                aria-label="닫기"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <span className="font-semibold text-lg">AI SMater 상담</span>
            </div>
            <button type="button" className="p-1 rounded-full hover:bg-black/10" aria-label="더보기">
              <MoreHorizontal className="h-6 w-6" />
            </button>
          </div>

          {/* 채팅 영역 - 카톡 배경색 */}
          <div
            ref={chatScrollRef}
            className="flex-1 overflow-y-auto px-3 py-4 space-y-3 min-h-0"
            style={{ backgroundColor: KAKAO_CHAT_BG }}
          >
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex flex-col max-w-[75%] ${msg.isUser ? "items-end" : "items-start"}`}>
                  <div
                    className="px-3 py-2 rounded-lg shadow-sm break-words text-sm"
                    style={{
                      backgroundColor: msg.isUser ? KAKAO_BUBBLE_ME : KAKAO_BUBBLE_OTHER,
                      border: msg.isUser ? "none" : "1px solid rgba(0,0,0,0.08)",
                      borderTopLeftRadius: msg.isUser ? 18 : 4,
                      borderTopRightRadius: msg.isUser ? 4 : 18,
                      borderBottomLeftRadius: 18,
                      borderBottomRightRadius: 18,
                    }}
                  >
                    <span className="text-gray-900">{msg.text}</span>
                  </div>
                  <span className="text-[11px] text-gray-600 mt-0.5 px-1">{msg.time}</span>
      </div>
    </div>
            ))}
          </div>

          {/* 입력 영역 - 카톡 하단 */}
          <div className="flex items-end gap-2 p-3 bg-gray-100 border-t border-gray-200 shrink-0">
            <input
              type="text"
              placeholder="메시지를 입력하세요"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={handleChatKeyDown}
              className="flex-1 min-w-0 px-4 py-2.5 rounded-full border border-gray-300 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
            <button
              type="button"
              onClick={sendChatMessage}
              disabled={!chatInput.trim()}
              className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ backgroundColor: KAKAO_YELLOW }}
              aria-label="보내기"
            >
              <Send className="h-5 w-5 text-gray-900" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ContactSection;
