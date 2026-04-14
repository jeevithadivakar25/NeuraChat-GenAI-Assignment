/**
 * NeuraChat — Chat UI JavaScript
 * Author: Jeevitha
 * Assignment: Chat UI Development — CampusPe / EWIT Gen AI
 *
 * Features:
 *  - Message display with timestamps
 *  - Input handling (Enter/Shift+Enter, auto-resize)
 *  - Mock AI responses with typing indicator
 *  - Sidebar toggle (mobile)
 *  - Dark/Light theme toggle
 *  - Suggestion cards
 *  - Export chat as text file (Bonus)
 *  - Typewriter AI response animation (Bonus)
 *  - Message markdown formatting (Bonus)
 */

$(document).ready(function () {

  /* ============================================================
     STATE
     ============================================================ */
  let messageCount = 0;
  let isTyping = false;
  let conversationHistory = []; // For export

  /* ============================================================
     MOCK AI RESPONSES
     ============================================================ */
  const aiResponses = [
    "That's a great question! Let me think through this carefully.\n\nBased on what you've shared, here are a few key points to consider:\n\n**1.** The concept you're describing involves multiple layers of complexity.\n**2.** There are several approaches, each with distinct trade-offs.\n**3.** I'd recommend starting with the simplest solution first, then iterating.\n\nWould you like me to go deeper on any of these points?",
    "Absolutely! Here's how I'd approach this:\n\n```python\ndef solution(data):\n    # Process input\n    result = [item for item in data if item is not None]\n    return sorted(result)\n```\n\nThis code is clean, readable, and handles edge cases. Let me know if you want me to explain each line or adapt it to your specific use case.",
    "Great insight! The key distinction here is often misunderstood.\n\nTo put it simply: *think of it like building a house* — you need a solid foundation before adding walls and a roof. The same principle applies here.\n\nThe most important thing to remember is consistency and iteration. Does this help clarify things?",
    "I can definitely help with that! Here's a structured breakdown:\n\n- **Step 1**: Define your goal clearly before diving in\n- **Step 2**: Break the problem into smaller, manageable pieces\n- **Step 3**: Tackle each piece systematically\n- **Step 4**: Test and refine as you go\n\nThis approach works for everything from coding projects to essays. Want to apply it to your specific situation?",
    "Interesting question — this is something many people wonder about!\n\nThe short answer is: *it depends on your context*. But here's a more nuanced take:\n\nWhen we look at the evidence, we see that the most successful outcomes come from combining **structured thinking** with **creative exploration**. Neither alone is sufficient.\n\nWhat specific aspect would you like to explore further?",
    "Of course! Let me walk you through this step by step.\n\nFirst, it's important to understand the underlying principles at play. Once you grasp those, everything else follows naturally.\n\nThe fundamentals here revolve around three core ideas:\n1. **Clarity** — know what you're trying to achieve\n2. **Consistency** — apply your approach methodically\n3. **Curiosity** — always ask *why*, not just *how*\n\nDoes this framing make sense to you?",
    "That's something I find genuinely fascinating! Here's my perspective:\n\nThe history of this topic is rich with surprising twists. What seems obvious in hindsight was often deeply counterintuitive at first.\n\nIf you're looking to understand it deeply, I'd suggest starting with the **foundational concepts** and then working outward. The \"aha\" moments come when pieces start connecting.\n\nWhat's your current level of familiarity with this area?",
    "Great choice! Here's a concise summary to get you started:\n\n> *The best way to learn is by doing — but knowing where to start matters.*\n\nFor your situation, I'd recommend:\n\n1. **Read** the official documentation or a trusted resource\n2. **Practice** with small, real examples immediately\n3. **Build** something that matters to you — motivation is everything\n4. **Review** and improve as you gain experience\n\nYou've got this! Let me know what you're building."
  ];

  /* ============================================================
     UTILITY: Get current time string
     ============================================================ */
  function getTimeString() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  /* ============================================================
     UTILITY: Format message text (Bonus — markdown-like)
     ============================================================ */
  function formatText(text) {
    return text
      // Code blocks
      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Bold
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      // Block quote
      .replace(/^> (.+)/gm, '<blockquote style="border-left:3px solid var(--accent);padding-left:10px;margin:6px 0;opacity:0.85;">$1</blockquote>')
      // Numbered list items
      .replace(/^\d+\. (.+)/gm, '<li style="margin-left:16px;">$1</li>')
      // Bullet list items
      .replace(/^- (.+)/gm, '<li style="margin-left:16px;">$1</li>')
      // Line breaks
      .replace(/\n/g, '<br>');
  }

  /* ============================================================
     TASK 3.1: addMessage — create and display a message
     ============================================================ */
  function addMessage(text, sender) {
    messageCount++;
    const time = getTimeString();
    const isUser = sender === 'user';

    const rowClass = isUser ? 'message-row user-row' : 'message-row ai-row';
    const avatarClass = isUser ? 'avatar user-avatar-msg' : 'avatar ai-avatar';
    const avatarContent = isUser
      ? '<span>J</span>'
      : '<i class="fa-solid fa-bolt"></i>';
    const bubbleClass = isUser ? 'bubble user-bubble' : 'bubble ai-bubble';
    const senderName = isUser ? 'You' : 'NeuraChat';
    const formattedText = isUser ? escapeHtml(text).replace(/\n/g, '<br>') : formatText(text);

    const html = `
      <div class="${rowClass}" id="msg-${messageCount}">
        <div class="${avatarClass}">${avatarContent}</div>
        <div class="message-content">
          <div class="message-header">
            <span class="sender-name">${senderName}</span>
            <span class="message-time">${time}</span>
          </div>
          <div class="${bubbleClass}">${formattedText}</div>
        </div>
      </div>
    `;

    $('#messagesContainer').append(html);

    // Store for export
    conversationHistory.push({ sender: senderName, text, time });

    scrollToBottom();
    return messageCount;
  }

  /* Escape HTML for user messages (security) */
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ============================================================
     Bonus: Typewriter animation for AI responses
     ============================================================ */
  function typewriterMessage(text, msgId) {
    const $bubble = $(`#msg-${msgId} .bubble`);
    const formatted = formatText(text);
    $bubble.html('');

    // Use a simple character reveal approach
    let i = 0;
    const raw = text;
    const speed = 12; // ms per char

    function typeNext() {
      if (i < raw.length) {
        // Reveal one more character and re-format
        i += Math.ceil(raw.length / 120); // speed up for longer messages
        if (i > raw.length) i = raw.length;
        const partial = raw.substring(0, i);
        $bubble.html(formatText(partial));
        scrollToBottom();
        setTimeout(typeNext, speed);
      } else {
        $bubble.html(formatted); // ensure final is clean
        scrollToBottom();
      }
    }
    typeNext();
  }

  /* ============================================================
     TASK 3.1: scrollToBottom
     ============================================================ */
  function scrollToBottom() {
    const $area = $('#messagesArea');
    $area.stop().animate({ scrollTop: $area[0].scrollHeight }, 220);
  }

  /* ============================================================
     TASK 3.2 / 3.3: sendMessage — core message send logic
     ============================================================ */
  function sendMessage() {
    const rawText = $('#messageInput').val().trim();
    if (!rawText || isTyping) return;

    // Hide welcome screen after first message
    $('#welcomeScreen').fadeOut(250, function () { $(this).remove(); });

    // Add user message
    addMessage(rawText, 'user');

    // Clear and reset input
    $('#messageInput').val('').trigger('input');
    $('#sendBtn').prop('disabled', true);

    // Show typing indicator
    isTyping = true;
    $('#typingIndicator').fadeIn(200);
    scrollToBottom();

    // Get random AI response
    const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];

    // Simulate AI delay (1–2 seconds)
    const delay = 1000 + Math.random() * 1000;

    setTimeout(function () {
      $('#typingIndicator').fadeOut(150, function () {
        isTyping = false;
        const msgId = addMessage(randomResponse, 'ai');
        // Bonus: typewriter animation
        typewriterMessage(randomResponse, msgId);
      });
    }, delay);
  }

  /* ============================================================
     TASK 3.2: Input event handlers
     ============================================================ */

  // Enable/disable send button based on input
  $('#messageInput').on('input', function () {
    const hasText = $(this).val().trim().length > 0;
    $('#sendBtn').prop('disabled', !hasText);

    // Auto-resize textarea
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 160) + 'px';
  });

  // Enter to send, Shift+Enter for new line
  $('#messageInput').on('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!$(this).val().trim()) return;
      sendMessage();
    }
  });

  // Send button click
  $('#sendBtn').on('click', function () {
    sendMessage();
  });

  /* ============================================================
     TASK 1.2 / 3.3: Suggestion cards — fill input and send
     ============================================================ */
  $(document).on('click', '.suggestion-card', function () {
    const prompt = $(this).data('prompt');
    $('#messageInput').val(prompt).trigger('input');
    $('#messageInput').focus();
    sendMessage();
  });

  /* ============================================================
     TASK 4.2: Mobile sidebar toggle
     ============================================================ */
  $('#hamburgerBtn').on('click', function () {
    $('#sidebar').addClass('open');
    $('#sidebarOverlay').addClass('active');
  });

  function closeSidebar() {
    $('#sidebar').removeClass('open');
    $('#sidebarOverlay').removeClass('active');
  }

  $('#sidebarOverlay').on('click', closeSidebar);
  $('#sidebarClose').on('click', closeSidebar);

  /* ============================================================
     TASK 4.1: New chat button
     ============================================================ */
  $('#newChatBtn').on('click', function () {
    // Clear messages
    $('#messagesContainer').empty();
    conversationHistory = [];
    messageCount = 0;
    isTyping = false;
    $('#typingIndicator').hide();

    // Rebuild welcome screen
    const welcomeHtml = `
      <div class="welcome-screen" id="welcomeScreen">
        <div class="welcome-inner">
          <div class="welcome-logo">
            <div class="logo-ring"><i class="fa-solid fa-bolt"></i></div>
          </div>
          <h1 class="welcome-title">What can I help with?</h1>
          <p class="welcome-subtitle">Ask anything — I think, reason, and create with you.</p>
          <div class="suggestions-grid" id="suggestionsGrid">
            <div class="suggestion-card" data-prompt="Explain how neural networks learn from data in simple terms">
              <div class="card-icon"><i class="fa-solid fa-brain"></i></div>
              <div class="card-body-text">
                <div class="card-title">Explain AI concepts</div>
                <div class="card-desc">Break down neural networks, transformers, or any AI topic simply</div>
              </div>
            </div>
            <div class="suggestion-card" data-prompt="Write a Python function to sort a list of dictionaries by a specific key">
              <div class="card-icon"><i class="fa-solid fa-code"></i></div>
              <div class="card-body-text">
                <div class="card-title">Write code</div>
                <div class="card-desc">Generate, debug, or explain code in any programming language</div>
              </div>
            </div>
            <div class="suggestion-card" data-prompt="What are the key trends shaping the future of technology in 2025?">
              <div class="card-icon"><i class="fa-solid fa-globe"></i></div>
              <div class="card-body-text">
                <div class="card-title">Explore ideas</div>
                <div class="card-desc">Discuss trends, theories, or brainstorm creative concepts</div>
              </div>
            </div>
            <div class="suggestion-card" data-prompt="Help me write a professional email to request a meeting with a potential client">
              <div class="card-icon"><i class="fa-solid fa-pen-nib"></i></div>
              <div class="card-body-text">
                <div class="card-title">Help me write</div>
                <div class="card-desc">Craft emails, essays, reports, or any kind of writing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    $('#messagesArea').prepend(welcomeHtml);
    $('#messageInput').val('').trigger('input').focus();

    // Add to sidebar history
    const newItem = `
      <div class="history-item active">
        <i class="fa-regular fa-comment"></i>
        <span>New conversation</span>
      </div>
    `;
    $('.history-item').removeClass('active');
    $('#chatHistory').prepend(newItem);

    closeSidebar();
  });

  /* History items click */
  $(document).on('click', '.history-item', function () {
    $('.history-item').removeClass('active');
    $(this).addClass('active');
    closeSidebar();
  });

  /* ============================================================
     Bonus: Dark / Light theme toggle
     ============================================================ */
  $('#themeToggle').on('click', function () {
    const $html = $('html');
    const isDark = $html.attr('data-theme') === 'dark';

    $html.attr('data-theme', isDark ? 'light' : 'dark');
    $('#themeIcon').removeClass('fa-moon fa-sun').addClass(isDark ? 'fa-sun' : 'fa-moon');
    $('#themeLabel').text(isDark ? 'Dark mode' : 'Light mode');
  });

  /* ============================================================
     Bonus: Export chat as .txt file (Blob API)
     ============================================================ */
  $('#exportBtn').on('click', function () {
    if (conversationHistory.length === 0) {
      alert('No messages to export yet!');
      return;
    }

    let content = '=== NeuraChat Export ===\n';
    content += `Date: ${new Date().toLocaleString()}\n`;
    content += '========================\n\n';

    conversationHistory.forEach(function (msg) {
      content += `[${msg.time}] ${msg.sender}:\n${msg.text}\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const $a = $('<a>', {
      href: url,
      download: `neurachat-export-${Date.now()}.txt`
    }).appendTo('body');
    $a[0].click();
    $a.remove();
    URL.revokeObjectURL(url);
  });

  /* ============================================================
     INIT: Focus input on load
     ============================================================ */
  $('#messageInput').focus();

}); // end document.ready
