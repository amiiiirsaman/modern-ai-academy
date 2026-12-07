import CodeBlock from '../CodeBlock';

export default function CodeBlockExample() {
  const code = `from strands import Agent
from strands.models import BedrockModel

# Configure the model to use
model = BedrockModel(model_id="<your-claude-sonnet-5-5-bedrock-model-id>")  # placeholder: copy from the Bedrock console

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
