const Footer = () => (
  <footer className="border-t bg-muted/50 py-8">
    <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
      <p className="font-semibold text-foreground mb-1">AI SMater</p>
      <p>소상공인을 위한 AI 마케팅 자동화 솔루션</p>
      <p className="mt-2">© {new Date().getFullYear()} AI SMater. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
