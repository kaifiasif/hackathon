import { useState, useRef, useEffect } from "react"
import { 
  SparklesIcon, 
  PaperclipIcon, 
  MicIcon, 
  ArrowUpIcon, 
  GlobeIcon, 
  ChevronDownIcon, 
  PaletteIcon, 
  CodeIcon,
  RotateCcwIcon
} from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  time: string
  model?: string
}

export function AIChatView() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [activeModel, setActiveModel] = useState("Claude 3.5 sonnet")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom when messages change or typing status changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  // Handle sending a message
  const handleSend = (textToSend?: string) => {
    const messageText = textToSend || input
    if (!messageText.trim()) return

    const now = new Date()
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: messageText,
      time: timeString
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    triggerAiResponse(messageText)
  }

  // Trigger simulated AI response after a delay
  const triggerAiResponse = (userText: string) => {
    setIsTyping(true)

    setTimeout(() => {
      const now = new Date()
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      let aiText = ""

      const textLower = userText.toLowerCase()
      if (textLower.includes("code") || textLower.includes("component") || textLower.includes("css")) {
        aiText = "Here is a clean Tailwind CSS code block for a premium glassmorphic card component:\n\n```html\n<div className=\"relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-lg transition-all hover:scale-[1.01] hover:border-white/30\">\n  <!-- Orb Light Background -->\n  <div className=\"absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-tr from-pink-400 to-violet-400 blur-xl opacity-30\" />\n  \n  <h3 className=\"text-lg font-semibold text-foreground\">Glassmorphism Card</h3>\n  <p className=\"mt-2 text-sm text-muted-foreground leading-relaxed\">\n    Customize the blur and gradients to create beautiful micro-interactions in dark mode.\n  </p>\n</div>\n```\n\nYou can customize the `backdrop-blur-md` and colors depending on your core layout palette."
      } else if (textLower.includes("summary") || textLower.includes("architectur")) {
        aiText = "Here is a summary of the **Key Architectural Principles of Clean React Applications**:\n\n1. **Separation of Concerns**: Keep component layouts separate from business logic using custom hooks (`useSidebar`, `useTheme`).\n2. **Unidirectional Data Flow**: Pass down states through props or Context APIs and avoid direct mutations.\n3. **Component Reusability**: Extract generic elements into atomic UI folders (such as `@/components/ui/button`, `@/components/ui/avatar`).\n4. **Performance Optimization**: Use memoization (`useMemo`, `useCallback`) only when wrapping heavy computations to avoid unnecessary re-renders."
      } else if (textLower.includes("design") || textLower.includes("palette")) {
        aiText = "To create a state-of-the-art **Premium Dark Mode Palette**, use harmonized HSL values that avoid pure pitch black (`#000`). Pitch black tires the eyes and causes visual glow effects in high contrast.\n\nTry this HSL palette:\n- **Background**: `hsl(240, 10%, 4%)` (Deep midnight black/gray)\n- **Card/Popovers**: `hsl(240, 10%, 9%)` (Subtle dark elevation)\n- **Primary Accent**: `hsl(263.4, 70%, 50.4%)` (Sleek Royal Violet)\n- **Muted**: `hsl(240, 5%, 60%)` (Softer neutral grey for typography)"
      } else if (textLower.includes("research") || textLower.includes("tailwind")) {
        aiText = "Regarding **Tailwind CSS v4 updates**:\n\n- **Native CSS Parser**: Built entirely in Rust, Tailwind v4 is up to **10x faster** than v3. It integrates directly with modern build tools without relying on heavy PostCSS pipelines.\n- **First-Class CSS variables**: Configuration is done using `@theme` inside standard CSS files instead of config JavaScript code.\n- **Automatic Container Queries**: Native support for `@container` makes modular responsive grids simpler to design."
      } else {
        aiText = `Thank you for asking! I'm using the **${activeModel}** model to assist you.\n\nI can help you debug TypeScript errors, write clean frontend components, or plan complex features. Let me know what you'd like to code next!`
      }

      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        role: "assistant",
        content: aiText,
        time: timeString,
        model: activeModel
      }

      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1200)
  }

  // Prepopulate and send from suggestion pills
  const selectSuggestion = (type: string) => {
    let prompt = ""
    switch (type) {
      case "Summary":
        prompt = "Summarize the key architectural principles of clean React apps."
        break
      case "Code":
        prompt = "Write a clean Tailwind CSS glassmorphic card component with smooth hover transitions."
        break
      case "Design":
        prompt = "How do I create a premium dark mode color palette with custom HSL values?"
        break
      case "Research":
        prompt = "What are the latest updates on Tailwind CSS v4 performance benefits?"
        break
      default:
        prompt = "Ask me anything..."
    }
    handleSend(prompt)
  }

  // Custom renderer for message styling
  const formatMessageContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g)
    return parts.map((part, index) => {
      if (part.startsWith("```")) {
        const code = part.replace(/```/g, "").trim()
        const lines = code.split("\n")
        const language = lines[0].match(/^[a-zA-Z0-9_-]+$/) ? lines[0] : ""
        const codeContent = language ? lines.slice(1).join("\n") : lines.join("\n")

        return (
          <div key={index} className="my-3 rounded-xl overflow-hidden border border-border bg-muted/60 dark:bg-muted/10 font-mono text-[12px] shadow-sm">
            <div className="bg-muted px-4 py-2 border-b border-border/80 text-[10px] text-muted-foreground flex justify-between items-center">
              <span>{language ? language.toUpperCase() : "CODE"}</span>
              <Button 
                variant="ghost"
                size="xs"
                onClick={() => navigator.clipboard.writeText(codeContent)}
                className="hover:text-foreground hover:bg-transparent h-auto p-0 font-normal cursor-pointer"
              >
                Copy
              </Button>
            </div>
            <pre className="p-4 overflow-x-auto text-foreground/90 leading-relaxed select-all">
              <code>{codeContent}</code>
            </pre>
          </div>
        )
      }

      const textLines = part.split("\n")
      return textLines.map((line, lIdx) => {
        // Simple bold parser
        const boldParts = line.split(/(\*\*.*?\*\*)/g)
        const renderedLine = boldParts.map((bp, bpIdx) => {
          if (bp.startsWith("**") && bp.endsWith("**")) {
            return <strong key={bpIdx} className="font-semibold text-foreground">{bp.slice(2, -2)}</strong>
          }
          return bp
        })

        // Improved list/number parser
        const isNumbered = line.trim().match(/^(\d+)\.\s/)
        if (line.trim().startsWith("- ") || isNumbered) {
          const isBullet = line.trim().startsWith("- ")
          const numPrefix = isNumbered ? isNumbered[1] + "." : "•"
          const cleanLine = isBullet ? line.trim().substring(2) : line.trim().replace(/^\d+\.\s/, "")
          return (
            <div key={`${index}-${lIdx}`} className="flex items-start gap-2 ml-4 my-1.5 text-sm text-foreground/80">
              <span className="text-violet-500 font-semibold mt-0.5 shrink-0 select-none text-xs">{numPrefix}</span>
              <span>{cleanLine}</span>
            </div>
          )
        }

        return (
          <p key={`${index}-${lIdx}`} className="min-h-[1rem] my-1.5 text-sm text-foreground/80 leading-relaxed">
            {renderedLine}
          </p>
        )
      })
    })
  }

  return (
    <div className="flex flex-1 overflow-hidden h-[calc(100vh-var(--header-height))] bg-background p-4 md:p-6">
      
      {/* Container Rounded Card Wrapper */}
      <div className="flex flex-1 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-card shadow-xs w-full h-full">
        
        {/* Main Chat Canvas (Full width, history sidebar removed) */}
        <main className="flex-1 flex flex-col overflow-hidden h-full bg-card relative">
          
          {/* Chat Header */}
          <div className="h-14 flex items-center justify-between px-6 border-b border-zinc-200 dark:border-zinc-800 bg-card shrink-0">
            <div className="flex items-center gap-2">
              <SparklesIcon className="h-4 w-4 text-violet-500 animate-pulse" />
              <span className="text-xs font-bold text-foreground/90">AI Assistant</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setMessages([])}
              className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
            >
              <RotateCcwIcon className="h-3.5 w-3.5" />
              <span>Clear Chat</span>
            </Button>
          </div>

          {/* Messages / Greeting list */}
          <div className="flex-1 overflow-y-auto">
            {messages.length === 0 ? (
              /* Empty Greeting State */
              <div className="h-full flex flex-col justify-center items-center py-12">
                
                {/* Specular Glow 3D Orb */}
                <div className="relative flex justify-center items-center h-48 mb-6">
                  {/* Outer soft glow blur */}
                  <div className="absolute w-40 h-40 rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/25 to-orange-400/20 blur-3xl opacity-80 animate-pulse duration-4000" />
                  
                  {/* Glassmorphic 3D Sphere */}
                  <div 
                    className="relative w-32 h-32 rounded-full border border-white/30 dark:border-zinc-700/50 shadow-[inset_0_8px_20px_rgba(255,255,255,0.4),inset_0_-8px_20px_rgba(0,0,0,0.05),0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,182,193,0.35) 0%, rgba(221,160,221,0.2) 50%, rgba(255,222,173,0.25) 100%)',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)'
                    }}
                  >
                    {/* Radial core reflection */}
                    <div 
                      className="absolute w-20 h-20 rounded-full blur-md" 
                      style={{
                        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)'
                      }}
                    />
                    
                    {/* Top specular highlight ring */}
                    <div className="absolute top-2.5 left-3.5 w-10 h-5 rounded-full bg-gradient-to-b from-white/25 to-transparent rotate-[-20deg] blur-xs" />
                  </div>
                </div>

                {/* Greeting text */}
                <div className="text-center space-y-2.5 px-4 mb-8">
                  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground/90">
                    Good Morning, Kaifi Asif
                  </h2>
                  <p className="text-2xl md:text-3xl font-semibold tracking-tight">
                    How Can I{" "}
                    <span className="bg-gradient-to-r from-pink-500 via-violet-500 to-indigo-500 bg-clip-text text-transparent">
                      Assist You Today?
                    </span>
                  </p>
                </div>

              </div>
            ) : (
              /* Chat messages list */
              <div className="py-6 space-y-4">
                {messages.map((msg) => {
                  const isUser = msg.role === "user"

                  if (isUser) {
                    return (
                      <div key={msg.id} className="flex gap-4 p-4 max-w-3xl mx-auto w-full group hover:bg-muted/10 transition-colors rounded-lg">
                        <Avatar className="h-8 w-8 border border-border mt-0.5 shrink-0">
                          <AvatarImage src="/avatars/shadcn.jpg" />
                          <AvatarFallback className="text-xs font-semibold bg-violet-500/10 text-violet-600">KA</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">Kaifi Asif</span>
                            <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                          </div>
                          <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      </div>
                    )
                  }

                  return (
                    <div key={msg.id} className="flex gap-4 p-4 max-w-3xl mx-auto w-full group hover:bg-muted/10 transition-colors rounded-lg bg-muted/20 border border-border/30">
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-pink-500 via-violet-500 to-indigo-500 flex items-center justify-center text-white shadow-xs mt-0.5 shrink-0">
                        <SparklesIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">Assistant</span>
                            <span className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono font-medium">{msg.model || "Claude 3.5 sonnet"}</span>
                            <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          {formatMessageContent(msg.content)}
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex gap-4 p-4 max-w-3xl mx-auto w-full bg-muted/20 border border-border/30 rounded-lg">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-pink-500 via-violet-500 to-indigo-500 flex items-center justify-center text-white shadow-xs shrink-0">
                      <SparklesIcon className="h-4 w-4 animate-pulse" />
                    </div>
                    <div className="flex-1 flex items-center gap-1.5 py-2">
                      <span className="text-xs text-muted-foreground italic mr-2">Assistant is thinking...</span>
                      <span className="h-1.5 w-1.5 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="h-1.5 w-1.5 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="h-1.5 w-1.5 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Bottom Input Area */}
          <div className="p-4 max-w-3xl w-full mx-auto pb-6 mt-auto">
            
            <div className="border border-border bg-muted/20 dark:bg-muted/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-xs flex flex-col transition-all focus-within:border-border/100 focus-within:ring-1 focus-within:ring-ring">
              
              {/* Top Upgrading Banner */}
              <div className="flex items-center justify-between px-4 py-1.5 bg-muted/50 dark:bg-muted/10 border-b border-border/50 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <SparklesIcon className="h-3 w-3 text-violet-500" />
                  <span>Use our faster AI on Pro Plan</span>
                </div>
                <Button variant="link" size="xs" className="h-auto p-0 font-semibold text-violet-500 hover:text-violet-600 hover:no-underline">
                  Upgrade
                </Button>
              </div>

              {/* Input message content */}
              <div className="px-4 pt-3 pb-1">
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSend()
                    }
                  }}
                  placeholder="Ask me anything..."
                  className="w-full bg-transparent resize-none border-0 p-0 text-sm focus:ring-0 focus-visible:outline-hidden placeholder:text-muted-foreground/60 min-h-[44px]"
                />
              </div>

              {/* Actions Footer row */}
              <div className="flex items-center justify-between px-3 pb-3 pt-1">
                <div className="flex items-center gap-2">
                  
                  {/* Paperclip upload button */}
                  <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:text-foreground">
                    <PaperclipIcon className="h-4 w-4" />
                  </Button>

                  {/* Model dropdown badge (Fixed left-padding overlap) */}
                  <div className="relative flex items-center">
                    <GlobeIcon className="absolute left-3.5 h-3.5 w-3.5 text-muted-foreground/80 pointer-events-none" />
                    <select
                      value={activeModel}
                      onChange={(e) => setActiveModel(e.target.value)}
                      className="flex h-8 items-center rounded-full border border-border bg-background pl-9 pr-8 py-1 text-[11px] font-medium shadow-xs transition-colors hover:bg-muted/50 focus:outline-hidden appearance-none cursor-pointer text-foreground/80"
                    >
                      <option value="Claude 3.5 sonnet">Claude 3.5 sonnet</option>
                      <option value="GPT-4o">GPT-4o</option>
                      <option value="Gemini 1.5 Pro">Gemini 1.5 Pro</option>
                    </select>
                    <ChevronDownIcon className="absolute right-2.5 h-3 w-3 text-muted-foreground/80 pointer-events-none" />
                  </div>

                </div>

                {/* Right side options: Mic, Send */}
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:text-foreground">
                    <MicIcon className="h-4 w-4" />
                  </Button>

                  <Button
                    onClick={() => handleSend()}
                    disabled={!input.trim()}
                    size="icon-sm"
                    className={`rounded-full transition-all cursor-pointer ${
                      input.trim()
                        ? "bg-foreground text-background hover:opacity-90 active:scale-95"
                        : "bg-muted text-muted-foreground/40"
                    }`}
                    aria-label="Send message"
                  >
                    <ArrowUpIcon className="h-4 w-4" />
                  </Button>
                </div>

              </div>

            </div>

            {/* Quick Suggestions row */}
            <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
              <Button 
                variant="outline"
                size="sm"
                onClick={() => selectSuggestion("Summary")} 
                className="flex items-center gap-1.5 rounded-full bg-background/50 text-foreground/80 hover:text-foreground shadow-xs cursor-pointer"
              >
                <SparklesIcon className="h-3.5 w-3.5 text-violet-500" />
                <span>Summary</span>
              </Button>
              <Button 
                variant="outline"
                size="sm"
                onClick={() => selectSuggestion("Code")} 
                className="flex items-center gap-1.5 rounded-full bg-background/50 text-foreground/80 hover:text-foreground shadow-xs cursor-pointer"
              >
                <CodeIcon className="h-3.5 w-3.5 text-pink-500" />
                <span>Code</span>
              </Button>
              <Button 
                variant="outline"
                size="sm"
                onClick={() => selectSuggestion("Design")} 
                className="flex items-center gap-1.5 rounded-full bg-background/50 text-foreground/80 hover:text-foreground shadow-xs cursor-pointer"
              >
                <PaletteIcon className="h-3.5 w-3.5 text-orange-500" />
                <span>Design</span>
              </Button>
              <Button 
                variant="outline"
                size="sm"
                onClick={() => selectSuggestion("Research")} 
                className="flex items-center gap-1.5 rounded-full bg-background/50 text-foreground/80 hover:text-foreground shadow-xs cursor-pointer"
              >
                <GlobeIcon className="h-3.5 w-3.5 text-indigo-500" />
                <span>Research</span>
              </Button>
            </div>

          </div>

        </main>

      </div>

    </div>
  )
}
