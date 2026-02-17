import { useState, useEffect } from "react";

interface UseTypingAnimationOptions {
  text: string;
  speed?: number; // 타이핑 속도 (ms)
  delay?: number; // 문장 완성 후 대기 시간 (ms)
  loop?: boolean; // 반복 여부
}

export function useTypingAnimation({
  text,
  speed = 100,
  delay = 3000,
  loop = true,
}: UseTypingAnimationOptions) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let currentIndex = 0;

    const type = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        setIsTyping(true);
        timeoutId = setTimeout(type, speed);
      } else {
        // 문장 완성
        setIsTyping(false);
        if (loop) {
          // delay 후 다시 시작
          timeoutId = setTimeout(() => {
            setDisplayedText("");
            currentIndex = 0;
            setIsTyping(true);
            type();
          }, delay);
        }
      }
    };

    type();

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [text, speed, delay, loop]);

  return { displayedText, isTyping };
}
