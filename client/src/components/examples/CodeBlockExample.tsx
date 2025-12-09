import CodeBlock from '../CodeBlock';

export default function CodeBlockExample() {
  const code = `from strands import Agent
from strands.models import BedrockModel

# Configure the model to use
model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

# Create the agent
agent = Agent(
    model=model,
    system_prompt="You are a helpful assistant."
)

# Run the agent
response = agent("Hello, world!")
print(response.message['content'][0]['text'])`;

  return (
    <div className="p-6 bg-background">
      <CodeBlock code={code} language="python" title="strands_example.py" />
    </div>
  );
}
