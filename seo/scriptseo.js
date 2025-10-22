document.addEventListener('DOMContentLoaded', function() {
  // Tab switching
  const tabs = document.querySelectorAll('.tab-button');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  // Analyze current page
  document.getElementById('analyze-btn').addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    
    chrome.scripting.executeScript({
      target: {tabId: tab.id},
      func: getPageContent
    }, async (injectionResults) => {
      const resultsDiv = document.getElementById('analysis-results');
      resultsDiv.innerHTML = '<p>Analyzing... This may take a moment.</p>';
      
      try {
        const pageContent = injectionResults[0].result;
        const analysis = await analyzeSEOWithChatGPT(pageContent.text, tab.url);
        resultsDiv.innerHTML = formatAnalysisResults(analysis);
      } catch (error) {
        resultsDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
      }
    });
  });

  // Keyword research
  document.getElementById('keyword-btn').addEventListener('click', async () => {
    const keyword = document.getElementById('keyword-input').value.trim();
    if (!keyword) return;
    
    const resultsDiv = document.getElementById('keyword-results');
    resultsDiv.innerHTML = '<p>Finding keyword suggestions...</p>';
    
    try {
      const suggestions = await getKeywordSuggestions(keyword);
      resultsDiv.innerHTML = formatKeywordResults(suggestions);
    } catch (error) {
      resultsDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
  });

  // Backlink checker
  document.getElementById('backlink-btn').addEventListener('click', async () => {
    const url = document.getElementById('url-input').value.trim() || 
               (await chrome.tabs.query({active: true, currentWindow: true}))[0].url;
    
    const resultsDiv = document.getElementById('backlink-results');
    resultsDiv.innerHTML = '<p>Checking backlinks...</p>';
    
    try {
      const backlinkData = await getSEODataFromDeepSeek(url);
      resultsDiv.innerHTML = formatBacklinkResults(backlinkData);
    } catch (error) {
      resultsDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
  });
});

// Function to get page content
function getPageContent() {
  return {
    text: document.body.innerText,
    html: document.documentElement.innerHTML,
    meta: {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      keywords: document.querySelector('meta[name="keywords"]')?.content
    }
  };
}

// Helper functions to format results
function formatAnalysisResults(analysis) {
  // Parse the AI response and format for display
  let html = '<div class="analysis-section">';
  
  if (analysis.choices && analysis.choices[0].message.content) {
    const content = analysis.choices[0].message.content;
    // Convert markdown-style response to HTML
    html += content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em>$1</em>')
                  .replace(/\n/g, '<br>');
  } else {
    html += '<p>No analysis results returned.</p>';
  }
  
  html += '</div>';
  return html;
}