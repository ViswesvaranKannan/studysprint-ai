import json


def response(status_code, body):
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "POST,OPTIONS",
        },
        "body": json.dumps(body),
    }


def lambda_handler(event, context):
    try:
        # Handle browser CORS preflight request
        if event.get("requestContext", {}).get("http", {}).get("method") == "OPTIONS":
            return response(200, {"message": "OK"})

        # Parse request body
        body = event.get("body")

        if not body:
            return response(400, {
                "error": "Request body is required."
            })

        try:
            data = json.loads(body)
        except json.JSONDecodeError:
            return response(400, {
                "error": "Invalid JSON request body."
            })

        # Read user inputs
        topic = str(data.get("topic", "")).strip()
        level = str(data.get("level", "Beginner")).strip()
        duration = str(data.get("duration", "60 minutes")).strip()

        # Validate topic
        if not topic:
            return response(400, {
                "error": "Topic is required."
            })

        if len(topic) > 100:
            return response(400, {
                "error": "Topic must be 100 characters or less."
            })

        # Temporary mock response.
        # This function will be replaced with Amazon Bedrock later.
        study_data = {
            "topic": topic,
            "level": level,
            "duration": duration,

            "plan": [
                {
                    "title": f"{topic} Fundamentals",
                    "duration": "10 min",
                    "description": (
                        f"Understand the basic concepts and terminology "
                        f"of {topic}."
                    ),
                },
                {
                    "title": f"Core Concepts of {topic}",
                    "duration": "15 min",
                    "description": (
                        f"Learn the most important concepts and principles "
                        f"related to {topic}."
                    ),
                },
                {
                    "title": f"Practical Understanding",
                    "duration": "15 min",
                    "description": (
                        f"Explore practical examples and applications "
                        f"of {topic}."
                    ),
                },
                {
                    "title": "Practice",
                    "duration": "10 min",
                    "description": (
                        "Test your understanding with a short knowledge check."
                    ),
                },
                {
                    "title": "Quick Revision",
                    "duration": "10 min",
                    "description": (
                        "Review the key concepts and important points."
                    ),
                },
            ],

            "notes": [
                f"{topic} is an important area to understand through its core concepts and practical applications.",
                f"Start by learning the fundamental terminology associated with {topic}.",
                f"Focus on understanding concepts rather than memorizing definitions.",
                f"Use practical examples to strengthen your understanding of {topic}.",
            ],

            "quiz": [
                {
                    "question": f"What should you learn first when studying {topic}?",
                    "options": [
                        "Advanced implementation",
                        "Basic concepts",
                        "Unrelated topics",
                        "Only definitions",
                    ],
                    "answer": 1,
                },
                {
                    "question": f"What is an effective way to understand {topic}?",
                    "options": [
                        "Avoid examples",
                        "Memorize everything",
                        "Study concepts and practical examples",
                        "Skip the fundamentals",
                    ],
                    "answer": 2,
                },
                {
                    "question": "What is the best approach when learning a new technical topic?",
                    "options": [
                        "Start with the hardest concept",
                        "Build understanding from fundamentals",
                        "Skip practice",
                        "Study without revision",
                    ],
                    "answer": 1,
                },
                {
                    "question": "Why is practice useful while learning?",
                    "options": [
                        "It reinforces understanding",
                        "It replaces all theory",
                        "It removes the need for revision",
                        "It makes fundamentals unnecessary",
                    ],
                    "answer": 0,
                },
                {
                    "question": "What should you do after completing a study session?",
                    "options": [
                        "Forget the material",
                        "Move immediately to an unrelated topic",
                        "Review important concepts",
                        "Avoid testing yourself",
                    ],
                    "answer": 2,
                },
            ],
        }

        return response(200, study_data)

    except Exception as error:
        print(f"Unexpected error: {error}")

        return response(500, {
            "error": "Internal server error."
        })

