---
theme: default
background: https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920
class: text-center
highlighter: shiki
lineNumbers: false
info: |
  ## Tools and Skills for Agentic AI
  A Context Engineering Perspective
drawings:
  persist: false
transition: slide-left
title: Tools and Skills for Agentic AI
mdc: true
---

# Tools and Skills for Agentic AI

A Context Engineering Perspective

<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    Press Space for next page <carbon:arrow-right class="inline"/>
  </span>
</div>

---
layout: center
---

# What makes an agent intelligent?

<v-clicks>

- Not just the model
- Not just the prompts
- **The tools it has access to**

</v-clicks>

---
layout: center
---

# The Tool Paradox

```text
More Tools = More Capability
         ↓
         BUT
         ↓
More Tools = More Confusion = Worse Decisions
```

<v-click>

**Today's challenge:** Maximum capability with minimum cognitive load

</v-click>

---
layout: section
---

# PART I: THE BASICS

---

# What Are Tools?

<v-clicks>

**For humans:** Physical objects we use to accomplish tasks

**For AI agents:** Function calls that bridge reasoning and action

**The breakthrough:**
- LLM alone: Just text prediction  
- LLM + Tools: Can actually *do* things

</v-clicks>

---

# The Magic Moment

```typescript
User: "Check my calendar for tomorrow"

Agent thinks: Need calendar data
Agent calls: calendar_tool(date="2026-03-23")
Tool returns: [9am standup, 2pm design review, 4pm 1:1]

Agent: "You have three meetings tomorrow: 
        9am standup, 2pm design review, 
        and 4pm 1:1 with Sarah"
```

<v-click>

**This is the promise.**

</v-click>

---
layout: section
---

# PART II: WHAT GOES WRONG

---

# The Naive Approach

**Early 2023: The "More is Better" Era**

<v-clicks>

Strategy: Load all available tools into context

Typical system:
- 50-100 tools available
- All schemas in every request
- Agent picks from the full menu each time

**Spoiler: This doesn't scale.**

</v-clicks>

---

# Problem #1: Tool Confusion

**When everything looks like a nail...**

```python
Available tools:
  search_web
  brave_search
  web_fetch
  web_scrape
  google_search
```

<v-clicks>

User: "Search for news about AI"

Agent: 🤔 *[picks web_fetch]*

❌ Wrong tool — web_fetch downloads pages, doesn't search

</v-clicks>

---

# Problem #2: Context Pollution

**Token Budget Breakdown**

```text
System prompt:           2,000 tokens
Tool schemas (50 tools): 5,000 tokens
Conversation history:    3,000 tokens
User message:               50 tokens
────────────────────────────────────
Total used:             10,050 tokens
Reasoning space:       189,950 tokens
```

<v-click>

**You're paying for tool overhead on every single turn.**

</v-click>

---

# Problem #3: Decision Paralysis

**Cognitive load matters for AI too**

<v-clicks>

With 50 similar tools:
- More reasoning cycles spent on tool selection
- Higher chance of picking the wrong one
- Slower inference times
- More hallucinated tool calls

**Human analogy:** Try ordering from a 200-page menu

</v-clicks>

---
layout: section
---

# PART III: CONTEXT ENGINEERING AS CRAFT

---

# Precision in Tool Description

### Bad Description

```json
{
  "name": "search",
  "description": "Search for information",
  "parameters": {"query": "string"}
}
```

<v-clicks>

**What's wrong?**
- Vague purpose
- No usage guidance
- No parameter examples
- Agent has to guess

</v-clicks>

---

# Precision in Tool Description

### Good Description

```json
{
  "name": "web_search",
  "description": "Search the web using Brave Search API. 
                  Returns titles, URLs, and snippets.
                  
                  Use for: current events, factual lookups, 
                          finding sources
                  
                  NOT for: fetching page content (use web_fetch),
                          deep research (use browser)",
  
  "parameters": {
    "query": {
      "type": "string",
      "description": "Search query. Be specific. 
                     Example: 'claude 3.5 sonnet announcement' 
                     not 'claude'"
    }
  }
}
```

---

# Key Differences

**Context engineering principles for tool descriptions:**

<v-clicks>

- ✅ Says what it does AND when to use it
- ✅ Contrasts with related tools
- ✅ Gives parameter examples
- ✅ Sets clear expectations

**Every word in a tool description shapes agent behavior.**

</v-clicks>

---

# The Skill Pattern

**Problem:** Loading 100 tools burns tokens  
**Solution:** Group tools into skills, load on-demand

```text
Available skills (dormant):
├── weather (2 tools)
├── gmail (8 tools)
├── discord (15 tools)
└── github-pages (6 tools)

User: "What's the weather in London?"

[System detects weather intent]
[Loads weather skill]

Active tools: weather_current, weather_forecast

Agent uses: weather_current(location="London")
```

---

# Skill Pattern: Results

### Before (all tools loaded)
- 100 tools × 150 tokens avg = 15,000 tokens/request
- 100 requests/day = 1,500,000 tokens
- Cost: ~$4.50/day in overhead

<v-click>

### After (skill-based loading)
- 8 tools × 150 tokens avg = 1,200 tokens/request
- 100 requests/day = 120,000 tokens
- Cost: ~$0.36/day in overhead

**Savings: 92% reduction in tool-schema token burn** 🎉

</v-click>

---
layout: section
---

# PART IV: THE HARD PROBLEMS

---

# Hard Problem #1: Tool Result Size

**The Data Explosion Problem**

<v-clicks>

User: "Search my emails from last week"

Tool returns: 50 emails with full headers and body  
Result size: **150,000 tokens**

🔥 **Context window on fire** 🔥

</v-clicks>

---

# Solution: Result Engineering

### Naive response

```json
[
  {
    "id": "msg001",
    "from": "john@example.com",
    "to": "user@example.com",
    "subject": "Q4 Budget Review",
    "date": "2026-03-15T09:23:11Z",
    "body": "[3000 characters...]",
    "headers": { /* 20 fields */ }
  },
  // ... 49 more
]
```

**150,000 tokens** ❌

---

# Solution: Result Engineering

### Engineered response

```json
{
  "summary": {
    "total": 50,
    "top_senders": ["john@example.com", "sarah@client.com"]
  },
  "emails": [
    {
      "id": "msg001",
      "from": "john@example.com",
      "subject": "Q4 Budget Review",
      "date": "2026-03-15",
      "snippet": "Following up on our discussion..."
    }
    // Compact format; full text available via fetch_email(id)
  ]
}
```

**5,000 tokens** ✅

---

# Result Engineering Strategies

**Techniques:**

<v-clicks>

- 📄 **Pagination:** Return 10 results at a time
- 📊 **Summarization:** Tool does pre-processing
- 🔗 **Lazy loading:** Return IDs, fetch details on-demand
- 📡 **Streaming:** Allow early termination for large results

**Principle:** Give the agent what it needs, not everything you have

</v-clicks>

---

# Hard Problem #2: Tool Orchestration

**Sequential vs Parallel Execution**

Task: "Send me a morning briefing"

Needs: Weather + Calendar + Unread emails

---

# Sequential Execution (Bad)

```text
1. Call weather_tool()     ⏱️  800ms
2. Wait...
3. Call calendar_tool()    ⏱️  600ms
4. Wait...
5. Call email_unread()     ⏱️ 1200ms
6. Wait...
7. Compose briefing

Total: 2600ms + inference time
```

**Each tool call blocks the next one**

---

# Parallel Execution (Good)

```text
1. Call weather_tool()   ⎤
   Call calendar_tool()  ⎥ ⏱️ 1200ms (max)
   Call email_unread()   ⎦

2. All return

3. Compose briefing

Total: 1200ms + inference time
```

<v-click>

**Savings: 54% faster** ⚡

</v-click>

---

# Teaching Orchestration

**How do agents learn this?**

Context engineering in system prompt:

```text
When multiple tools have no dependencies, 
call them in parallel:

✅ <function_calls>
     <invoke name="weather"/>
     <invoke name="calendar"/>
     <invoke name="email_unread"/>
   </function_calls>

❌ Do NOT chain them sequentially unless 
   tool B needs data from tool A
```

<v-click>

**Agents learn patterns from instructions, not trial and error.**

</v-click>

---

# Hard Problem #3: Tool Failure

**What happens when tools break?**

Weather API goes down...

```text
Agent: [calls weather_tool]
Tool: ERROR: API timeout
Agent: [calls weather_tool again]
Tool: ERROR: API timeout
Agent: [calls weather_tool again]
Tool: ERROR: API timeout
Agent: "I couldn't get the weather"
```

<v-click>

**3 failed attempts, poor UX, no result**

</v-click>

---

# Graceful Degradation

**Good handling:**

```text
Agent: [calls weather_tool]
Tool: ERROR: API timeout (recoverable)

Agent: [recognizes error type, switches strategy]
Agent: [calls web_search("London weather today")]
Web: Returns BBC Weather snippets

Agent: "The weather API is down, but according to 
       BBC Weather, London is currently 15°C and 
       partly cloudy"
```

<v-click>

**Result delivered despite failure** ✅

</v-click>

---

# Enabling Graceful Degradation

**Requirements:**

<v-clicks depth="2">

1. **Structured error responses**
   - Error type: timeout, auth_failed, not_found, server_error
   - Recoverable: true/false
   - Alternative suggestions

2. **Fallback strategies in system prompt**
   - If primary tool fails, try X
   - If X unavailable, use Y approach

3. **Alternative tools available**
   - Agent needs multiple paths to same information

</v-clicks>

---
layout: section
---

# PART V: THE MCP REVOLUTION

---

# What is MCP?

**Model Context Protocol**

<v-clicks>

**The Old Problem:**  
Every tool integration was custom-built
- Want Gmail access? Write a wrapper
- Want Slack? Another wrapper
- Want database access? Yet another wrapper

**No standardization. Every agent, every tool, bespoke integration.**

</v-clicks>

---

# MCP's Promise

**One Protocol, Infinite Data Sources**

```text
        ┌─────────────┐
        │   Agent     │
        └─────┬───────┘
              │ MCP Protocol (standardized)
              │
              ├─── Gmail MCP Server
              ├─── Slack MCP Server
              ├─── Database MCP Server
              ├─── Filesystem MCP Server
              └─── [Any data source]
```

<v-click>

**Standardized:** Tool discovery, authentication, error handling, resource access

</v-click>

---

# MCP Tool Discovery

### Traditional
Tools hardcoded in system prompt

<v-click>

### MCP
Agent discovers tools at runtime

```python
# Agent queries MCP server
tools = mcp_client.list_tools()

# Returns dynamically:
[
  {
    "name": "search_emails",
    "description": "Search Gmail by query",
    "inputSchema": { ... }
  },
  {
    "name": "send_email",
    "description": "Send an email",
    "inputSchema": { ... }
  }
]
```

</v-click>

---

# The New Trend: Discovery vs Execution

**The MCP Efficiency Paradox**

<v-clicks>

Using MCP for **discovery**: ✅ Great  
Using MCP for **execution**: 🤔 Sometimes inefficient

**Why?**

Every tool call = round-trip through LLM
- Agent thinks
- Makes function call
- Waits for result
- Thinks again
- Next function call...

**For complex workflows: slow and expensive**

</v-clicks>

---

# The Emerging Pattern

**Discovery + Code Execution**

<v-clicks>

```text
Step 1: Use MCP to discover what's available
  Agent: [queries MCP server]
  MCP: Returns tool schemas + usage examples

Step 2: Agent writes code to execute
  Agent: [generates Python/JavaScript]
  Code: Directly calls APIs, composes operations
  Runtime: Executes, returns result
```

**Result: One LLM inference instead of 10+ tool calls**

</v-clicks>

---

# Example: Email Analysis (Old Way)

**50+ tool calls:**

```python
1. list_emails(unread=true)
   → Returns 50 IDs

2. get_email(id="001")
3. get_email(id="002")
4. get_email(id="003")
...
51. [compose summary]

Total: 50+ LLM interactions
```

---

# Example: Email Analysis (New Way)

**Discovery + Code:**

```python {all|2-3|5-9|11-19|all}
# Agent discovers gmail tools via MCP, then writes:

import gmail_client

client = gmail_client.from_mcp_config()

# Batch operation
unread = client.messages().list(
    userId='me',
    q='is:unread',
    maxResults=50
).execute()

summaries = []
for msg in unread['messages']:
    full_msg = client.messages().get(userId='me', id=msg['id']).execute()
    subject = get_header(full_msg, 'Subject')
    sender = get_header(full_msg, 'From')
    summaries.append(f"{sender}: {subject}")

return summaries
```

**Total: 1 LLM inference, 1 code execution**

---

# When to Use Each Approach

### Use MCP Tool Calls when:
- ✅ Simple, single operations
- ✅ High-level user actions
- ✅ Need maximum safety/control
- ✅ Latency doesn't matter

<v-click>

### Use Discovery + Code when:
- ✅ Complex workflows
- ✅ Batch operations
- ✅ Performance matters
- ✅ Multiple interdependent operations
- ✅ Data transformation needed

</v-click>

---

# The Hybrid Approach

**Best of Both Worlds**

```text
User: "Analyze my email patterns from last month"

Agent:
1. Uses MCP to discover gmail_client capabilities
2. Writes Python code to:
   - Fetch all emails from last month (batch)
   - Parse timestamps, senders, subjects
   - Group by sender, time-of-day
   - Calculate statistics
3. Executes code once
4. Uses charting tool (via MCP) to visualize
```

<v-click>

**MCP for capabilities, code for complexity**

</v-click>

---

# Context Engineering Implications

**What Changes with MCP:**

<v-clicks>

1. **Tool schemas don't need to live in system prompt**
   - Fetch on-demand via MCP
   - Reduces baseline context usage

2. **Tools can update without redeploying agent**
   - MCP server changes offerings
   - Agent discovers new capabilities automatically

3. **New challenge: Teaching when to use code**
   - "For batch operations, write code"
   - "For single actions, use tool calls"

4. **Code execution becomes first-class**
   - Need safe execution environments
   - Sandboxing, timeouts, resource limits

</v-clicks>

---

# The MCP Context Problem

**Same Tool, Different Needs**

<v-clicks>

MCP tools return the same data regardless of who's calling.

**Example: Weather Tool**

**Companion Agent needs:**
- "It's 15°C and partly cloudy, light breeze from the west"
- Rounded temps, human-friendly wind directions
- Casual, conversational format

**Scientific Agent needs:**
- Temperature: 15.23°C, Wind: 247° at 3.2 m/s
- Precise data, machine-readable format
- Raw measurements for analysis

**Problem:** One MCP server, one response format

</v-clicks>

---

# Solutions to Context Problem

**Approach 1: Agent-Side Transformation**
- MCP returns raw, detailed data
- Agent transforms based on its persona/requirements
- More flexible but requires agent intelligence

<v-click>

**Approach 2: Context-Aware MCP Servers**
```python
# MCP server receives agent context
def get_weather(location, agent_context):
    data = fetch_weather(location)
    
    if agent_context.type == "companion":
        return format_casual(data)
    elif agent_context.type == "scientific":
        return format_precise(data)
    
    return format_default(data)
```

</v-click>

---

# Solutions to Context Problem (cont.)

**Approach 3: Multiple Output Formats**
```json
{
  "raw": {
    "temp_celsius": 15.23,
    "wind_degrees": 247,
    "wind_speed_ms": 3.2
  },
  "casual": "15°C, partly cloudy, light breeze from west",
  "scientific": "T: 15.23°C, W: 247° @ 3.2m/s",
  "compact": "15°C W 3m/s"
}
```

Agent picks the format it needs.

<v-click>

**Best practice:** Raw data + agent-side transformation  
Keeps MCP servers simple, agents smart and adaptable

</v-click>

---

# MCP Discovery + Advanced Patterns

**Combining Discovery Mechanisms**

<v-clicks>

**1. MCP Gateway with Semantic Search**
```text
Agent: "I need to analyze customer sentiment"

Gateway:
1. Semantic search across available MCP servers
2. Returns: email_server, crm_server, analytics_server
3. Agent discovers tools from relevant servers only
```

Instead of querying 50 MCP servers, semantic search finds the 3 relevant ones.

</v-clicks>

---

# Skills Discovery + MCP

**The Layered Approach**

```text
Layer 1: Skills Discovery (coarse-grained)
  Agent: "I need email capabilities"
  System: Loads 'gmail' skill
  
Layer 2: MCP Discovery (fine-grained)  
  Gmail skill exposes MCP server
  Agent: [queries MCP server]
  MCP: Returns 12 email-specific tools
  
Layer 3: Code Generation (efficient execution)
  Agent: Writes Python using MCP-discovered APIs
  Executes batch operations directly
```

<v-click>

**Result:** Best of all worlds
- Skills prevent tool bloat (coarse filtering)
- MCP enables dynamic tool updates (no redeploy)
- Code execution provides efficiency (batch ops)

</v-click>

---

# MCP Gateway Architecture

**Semantic Routing Example**

```python
class MCPGateway:
    def __init__(self):
        self.servers = {
            "gmail": GmailMCPServer(),
            "slack": SlackMCPServer(),
            "database": DatabaseMCPServer(),
            # ... 50+ servers
        }
        self.embeddings = load_server_descriptions()
    
    def discover(self, query: str):
        # Semantic search
        relevant = semantic_search(query, self.embeddings, top_k=3)
        
        # Query only relevant servers
        tools = []
        for server_name in relevant:
            tools.extend(self.servers[server_name].list_tools())
        
        return tools
```

---

# MCP Gateway Benefits

<v-clicks>

**1. Reduced Discovery Overhead**
- Don't query 100 MCP servers
- Semantic search finds relevant 3-5
- Faster, more focused tool lists

**2. Better Tool Selection**
- Fewer irrelevant tools = better agent decisions
- Context-aware filtering

**3. Scalability**
- Add new MCP servers without overwhelming agents
- Gateway handles complexity

**4. Composability**
- Combine tools from multiple servers
- Cross-server workflows

</v-clicks>

---

# AWS AgentCore Gateway

**Enterprise MCP Management**

<v-clicks>

**Features:**
- **Semantic Tool Discovery** — Natural language → relevant tools
- **MCP Server Registry** — Centralized server management
- **Load Balancing** — Distribute requests across instances
- **Caching** — Cache schemas for performance
- **Observability** — Built-in metrics and traces
- **Security** — Cedar policies + Interceptors

</v-clicks>

---

# AgentCore: Semantic Discovery

```python
import boto3

agentcore = boto3.client('bedrock-agentcore')

# Natural language query
response = agentcore.discover_tools(
    gatewayId='prod-gateway',
    query='analyze customer sentiment from support tickets',
    maxResults=5
)

# Returns relevant tools from multiple MCP servers
tools = response['tools']
# [
#   {'name': 'search_emails', 'server': 'email-mcp', 'score': 0.92},
#   {'name': 'get_tickets', 'server': 'crm-mcp', 'score': 0.89},
#   {'name': 'analyze_sentiment', 'server': 'ai-mcp', 'score': 0.85}
# ]
```

<v-click>

**Result:** Agent gets 5 relevant tools, not 100+

</v-click>

---

# AgentCore Gateway Architecture

```text
┌──────────────────────────────┐
│  Agent (Bedrock Agent)       │
└──────────────┬───────────────┘
               │
               ↓
┌──────────────────────────────┐
│  AgentCore Gateway           │
│                              │
│  ┌────────────────────────┐ │
│  │ Semantic Search Engine │ │
│  │ (Embeddings + Vectors) │ │
│  └────────────────────────┘ │
│                              │
│  ┌────────────────────────┐ │
│  │ MCP Server Registry    │ │
│  └────────────────────────┘ │
│                              │
│  ┌────────────────────────┐ │
│  │ Cedar Policy Engine    │ │
│  └────────────────────────┘ │
└──────────────┬───────────────┘
               │
       ┌───────┴────────┐
       │                │
   ┌───▼───┐       ┌───▼───┐
   │ Email │       │  CRM  │
   │  MCP  │       │  MCP  │
   └───────┘       └───────┘
```

---

# Register MCP Servers

```python
# Register with semantic descriptions
agentcore.register_mcp_server(
    gatewayId='prod-gateway',
    serverId='email-mcp',
    serverUrl='https://email-mcp.example.com',
    description='''Email management including search, 
                   read, send, and label operations. 
                   Supports Gmail and Exchange.''',
    tags=['email', 'communication', 'gmail']
)

agentcore.register_mcp_server(
    gatewayId='prod-gateway',
    serverId='crm-mcp',
    serverUrl='https://crm-mcp.example.com',
    description='''CRM with contacts, support tickets, 
                   sales pipeline, customer interactions.''',
    tags=['crm', 'customers', 'support']
)
```

<v-click>

Gateway automatically creates embeddings for semantic search

</v-click>

---

# Semantic Routing Flow

```python
query = "Find unresolved customer complaints from last week"

# 1. Embed query using Bedrock Embeddings
query_embedding = bedrock.embed(query)

# 2. Vector similarity search
relevant_servers = vector_search(query_embedding, top_k=3)
# Returns: ['crm-mcp', 'email-mcp', 'analytics-mcp']

# 3. Query only relevant servers
tools = []
for server in relevant_servers:
    tools.extend(mcp_client.list_tools(server))

# 4. Rank by relevance
ranked_tools = rank_by_relevance(tools, query)
```

<v-clicks>

**Benefits:**
- Query 3 servers instead of 50 (94% reduction)
- Better tool selection (semantic relevance)
- Scales to hundreds of MCP servers

</v-clicks>

---

# AgentCore vs DIY Implementation

| Aspect | DIY | AgentCore |
|--------|-----|-----------|
| **Policy Engine** | Custom RBAC | Cedar (verified) |
| **Tool Discovery** | Manual list | Semantic search |
| **Security** | Custom code | Interceptors + Policies |
| **Observability** | Build logging | Built-in metrics |
| **Scaling** | Manual | Auto-scaling |
| **Maintenance** | Update each agent | Update gateway once |

<v-click>

**Key Advantage:** Centralized control with minimal code

</v-click>

---
layout: section
---

# PART VI: SECURITY

---

# Security: The Elephant in the Room

**Agents with tools are agents with power.**

<v-clicks>

Tools can:
- Read sensitive data
- Modify databases
- Send emails
- Make purchases
- Delete files

**Without security, agentic systems are liabilities.**

</v-clicks>

---

# Security Layer 1: Tool Approval (HITL)

**Human-in-the-Loop Patterns**

<v-clicks>

**Always Approve:**
```text
Agent: "I want to send email to client@company.com"
System: [pauses execution]
User: [reviews, approves/rejects]
Agent: [executes if approved]
```

**Approve by Category:**
- Read operations: Automatic
- Write operations: Require approval
- Destructive operations: Always block

**Approve by Risk:**
- Low risk (read public data): Auto
- Medium risk (send email): Approve
- High risk (delete database): Block + manual override

</v-clicks>

---

# Tool Approval: Implementation

**Approval Modes**

```python
class ToolExecutor:
    def execute(self, tool, params):
        risk = self.assess_risk(tool, params)
        
        if risk == "low":
            return tool.execute(params)
        
        elif risk == "medium":
            if self.request_approval(tool, params):
                return tool.execute(params)
            else:
                return {"error": "User denied approval"}
        
        elif risk == "high":
            return {"error": "Operation blocked by policy"}
```

<v-click>

**Key:** Decisions happen before execution, not after

</v-click>

---

# Security Layer 2: Permissions

**Tool-Level Permissions**

<v-clicks>

**Role-Based Access:**
```yaml
roles:
  assistant:
    allowed_tools:
      - calendar_read
      - email_search
      - web_search
    denied_tools:
      - email_send
      - file_delete
      
  admin:
    allowed_tools: "*"
```

**Dynamic Permissions:**
- Time-based: "email_send" only 9am-6pm
- Context-based: "database_write" only in dev environment
- Budget-based: "api_call" limited to $10/day

</v-clicks>

---

# Security Layer 3: Parameter Verification

**Validate Before Execute**

```python
def verify_email_params(params):
    # Check recipients
    if params["to"] not in approved_domains:
        raise SecurityError("Recipient not in approved list")
    
    # Check attachments
    if "attachment" in params:
        if file_size(params["attachment"]) > MAX_SIZE:
            raise SecurityError("Attachment too large")
        
        if not scan_virus(params["attachment"]):
            raise SecurityError("Attachment failed security scan")
    
    # Check content
    if contains_sensitive_data(params["body"]):
        raise SecurityError("Email contains PII/secrets")
    
    return True
```

---

# Parameter Verification Patterns

<v-clicks>

**1. Allowlists over Blocklists**
```python
# ❌ Bad: Block known bad patterns
if email in ["spam@bad.com", ...]:
    block()

# ✅ Good: Allow only known good patterns
if email_domain not in approved_domains:
    block()
```

**2. Schema Validation**
- Type checking: string, int, email, URL
- Range checking: 0 < quantity < 100
- Format checking: valid JSON, proper encoding

**3. Content Scanning**
- PII detection (SSN, credit cards)
- Secret detection (API keys, passwords)
- Malicious pattern detection (SQL injection, XSS)

</v-clicks>

---

# Security Layer 4: Response Verification

**Verify & Redact Outputs**

```python
def verify_response(response):
    # Check for secrets leaked in response
    if contains_api_key(response):
        response = redact_secrets(response)
    
    # Check for PII
    if contains_pii(response):
        if not user_consented_to_pii:
            response = redact_pii(response)
    
    # Check for data exfiltration
    if response_size > MAX_RESPONSE_SIZE:
        raise SecurityError("Response suspiciously large")
    
    return response
```

---

# Response Redaction Example

**Before Redaction:**
```json
{
  "user": {
    "name": "John Doe",
    "email": "john@company.com",
    "ssn": "123-45-6789",
    "api_key": "sk_live_abc123xyz"
  }
}
```

<v-click>

**After Redaction:**
```json
{
  "user": {
    "name": "John Doe",
    "email": "john@company.com",
    "ssn": "[REDACTED]",
    "api_key": "[REDACTED]"
  }
}
```

</v-click>

---

# Security Layer 5: Tool Authentication

**Never Trust, Always Verify**

<v-clicks>

**1. Tool-Specific Credentials**
```python
# Each tool has its own auth
gmail_tool.authenticate(gmail_credentials)
slack_tool.authenticate(slack_credentials)

# Not: agent_auth_token_for_everything
```

**2. Credential Rotation**
- Auto-rotate API keys every 90 days
- Revoke on suspicious activity
- Store in secrets manager, not code

**3. Least Privilege**
- Tool gets minimum permissions needed
- Read-only unless write required
- Scoped to specific resources

</v-clicks>

---

# Authentication Patterns

**OAuth for User-Scoped Tools**
```python
# User grants permission to agent
oauth_flow = initiate_oauth("gmail", scope="read")
token = oauth_flow.complete()

# Agent acts on behalf of user
gmail_tool = GmailTool(oauth_token=token)
emails = gmail_tool.search("unread")  # User's emails only
```

<v-click>

**Service Accounts for System Tools**
```python
# Agent has its own identity
service_creds = load_service_account("agent-service@project.iam")
database_tool = DatabaseTool(credentials=service_creds)

# Audit log shows: "agent-service accessed users table"
```

</v-click>

---

# Security Best Practices

<v-clicks>

**1. Defense in Depth**
- Multiple security layers
- Failure at one layer ≠ total breach

**2. Audit Everything**
```json
{
  "timestamp": "2026-03-22T20:15:00Z",
  "agent_id": "assistant-main",
  "tool": "email_send",
  "params": {"to": "user@example.com", "subject": "..."},
  "approved_by": "user-123",
  "result": "success"
}
```

**3. Fail Secure**
- Errors → deny by default
- Unknown tool → require approval
- Timeout → cancel operation

</v-clicks>

---

# Security Best Practices (cont.)

<v-clicks>

**4. Rate Limiting**
```python
# Prevent runaway agents
limiter = RateLimiter(
    max_calls_per_minute=10,
    max_calls_per_hour=100,
    max_cost_per_day=50.00
)

if limiter.check(tool, agent_id):
    execute(tool)
else:
    raise RateLimitError("Agent exceeded limits")
```

**5. Sandbox Execution**
- Code execution in isolated containers
- No network access by default
- Limited CPU/memory/time

</v-clicks>

---

# Security: The Trade-offs

```text
More Security ⟷ Less Autonomy

Maximum Security:
  Every action requires approval
  Result: Slow, tedious, defeats purpose
  
Maximum Autonomy:
  Agent does whatever it wants
  Result: Dangerous, uncontrollable
  
The Goal:
  Right balance for your risk tolerance
```

<v-click>

**Start restrictive, loosen gradually as you build trust**

</v-click>

---

# AWS AgentCore: Enterprise Security

**Three-Layer Security Model:**

<v-clicks>

1. **Cedar Policy Engine** — Declarative access control
2. **Request Interceptors** — Parameter validation (Lambda)
3. **Response Interceptors** — Output sanitization (Lambda)

All managed through AgentCore Gateway

</v-clicks>

---

# AgentCore Policy: Cedar

**Formally Verified Access Control**

```rust
// Allow assistant to read calendar, deny email send
permit (
  principal == Agent::"assistant-main",
  action in [Action::"calendar:read", Action::"calendar:write"],
  resource == Calendar::"user-calendar"
);

forbid (
  principal == Agent::"assistant-main",
  action == Action::"email:send",
  resource
);
```

<v-clicks>

**Benefits:**
- Declarative & auditable
- Formally verifiable
- Fast evaluation (< 1ms)

</v-clicks>

---

# Cedar: Dynamic Permissions

```rust
// Time-based: only send emails during business hours
permit (
  principal,
  action == Action::"email:send",
  resource
) when {
  context.time >= time("09:00:00") &&
  context.time <= time("18:00:00") &&
  context.dayOfWeek in ["Mon", "Tue", "Wed", "Thu", "Fri"]
};

// Budget-based: limit API costs
permit (
  principal,
  action == Action::"api:call",
  resource
) when {
  principal.dailyCost < decimal("10.00")
};
```

---

# AgentCore: Request Interceptor

**Validate Parameters Before Execution (Lambda)**

```python
def lambda_handler(event, context):
    tool_name = event['tool']['name']
    params = event['tool']['parameters']
    
    if tool_name == "email_send":
        # Check approved domains
        if not is_approved_domain(params['to']):
            return {
                'decision': 'DENY',
                'reason': 'Recipient not approved'
            }
        
        # Check for PII
        if contains_pii(params['body']):
            return {
                'decision': 'DENY',
                'reason': 'Email contains PII'
            }
    
    return {'decision': 'ALLOW'}
```

---

# AgentCore: Response Interceptor

**Sanitize Output Before Agent Sees It (Lambda)**

```python
def lambda_handler(event, context):
    response = event['tool']['response']
    
    # Redact secrets (API keys, tokens)
    sanitized = redact_secrets(response)
    
    # Redact PII (SSN, credit cards)
    sanitized = redact_pii(sanitized)
    
    # Check size (prevent exfiltration)
    if len(json.dumps(sanitized)) > 100000:  # 100KB
        return {
            'decision': 'DENY',
            'reason': 'Response too large'
        }
    
    return {
        'decision': 'ALLOW',
        'modifiedResponse': sanitized
    }
```

---

# Complete AgentCore Security Flow

```text
Agent Request
    ↓
AgentCore Gateway
    ↓
Cedar Policy Evaluation
    ├─ Check permissions
    └─ [ALLOW/DENY]
    ↓
Request Interceptor (Lambda)
    ├─ Validate parameters
    ├─ Check authentication
    └─ [ALLOW/DENY]
    ↓
Tool Execution
    ↓
Response Interceptor (Lambda)
    ├─ Sanitize output
    ├─ Redact PII/secrets
    └─ Check size
    ↓
Agent Response
```

---
layout: section
---

# PART VII: THE FUTURE

---

# Where This Is Going

<v-clicks>

**1. Agents Learning Tool Composition**
- Today: We tell agents which tools to combine
- Tomorrow: Agents learn patterns from success

**2. Self-Improving Tool Descriptions**
- Track which descriptions lead to correct usage
- Auto-optimize schemas based on outcomes

**3. The Meta-Tool Problem**
- Agents that create new tools
- Generate API wrappers on the fly
- Combine tools into new abstractions

</v-clicks>

---
layout: center
---

# Context as Interface

**The Fundamental Insight:**

The way we describe tools **IS** the user interface

<v-click>

Better descriptions = Better agent behavior  
**With zero code changes**

</v-click>

<v-click>

**Every token in a tool description shapes intelligence**

</v-click>

---
layout: center
---

# The Balance

```text
          More Tools
               ↓
         More Capability
               ↓
         More Confusion
               ↓
        Worse Decisions


    THE GOAL:
    Maximum capability with 
    minimum cognitive load
```

---

# Key Takeaways

<v-clicks>

1. **Tool design is UI design** — for AI agents
2. **Less can be more** — skill-based loading beats dumping everything
3. **Results matter as much as calls** — manage context pollution
4. **Orchestration is learnable** — teach patterns in prompts
5. **MCP is a game-changer** — but watch for context problems
6. **Discovery + code execution** — more efficient than chained tool calls
7. **Security is not optional** — Cedar policies + Interceptors + verification
8. **AgentCore for production** — Semantic discovery, centralized security, built-in observability
9. **Context engineering shapes intelligence** — every token matters

</v-clicks>

---
layout: center
class: text-center
---

# The Punchline

**Tools aren't just features you add to an agent.**

<v-click>

They're how you shape:
- Its behavior
- Its possibilities  
- Its limitations

</v-click>

<v-click>

**Context engineering isn't about stuffing more in.**

**It's about curating what matters.**

</v-click>

---
layout: center
class: text-center
---

# The Future Isn't More Tools

<v-click>

# It's Smarter Tool Usage

</v-click>

---
layout: center
---

# AWS AgentCore: Production-Ready Patterns

**What AgentCore Provides:**

<v-clicks>

1. **Cedar Policies** — Formally verified access control
2. **Interceptors** — Request/response processing (Lambda)
3. **Gateway** — Semantic tool discovery + MCP management
4. **Observability** — Built-in metrics, traces, logs
5. **Scalability** — Auto-scaling, load balancing
6. **Security** — Defense in depth (policies + interceptors + encryption)

</v-clicks>

<v-click>

**When to Use AgentCore:**
- Enterprise deployments
- Multiple agents sharing tools
- Compliance requirements (audit logs, access control)
- Semantic tool discovery at scale

</v-click>

---
layout: center
---

# Questions?

**Resources:**
- MCP Specification: [spec.modelcontextprotocol.io](https://spec.modelcontextprotocol.io)
- OpenClaw Skills: [clawhub.com](https://clawhub.com)
- Tool Design Patterns: [docs.openclaw.ai/skills](https://docs.openclaw.ai/skills)

---
layout: center
---

# BONUS: Live Demonstrations

**If time permits:**

<v-clicks>

1. **Token cost analysis** — Real tool schemas, calculated overhead
2. **Parallel vs sequential** — Live timing comparison
3. **MCP discovery** — Show agent querying MCP server
4. **Tool description A/B test** — Same tool, different descriptions, different behavior

</v-clicks>

---
layout: end
class: text-center
---

# Thank You!
