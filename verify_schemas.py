import json
from models import ListenerOutput, AssignerOutput, RouterOutput

# Sample transcripts and metadata for verification
meeting_title = "Swarm Project Sync"
meeting_date = "2026-07-18"

# 1. Verification of ListenerOutput
listener_data = {
    "meeting_title": meeting_title,
    "meeting_date": meeting_date,
    "items": [
        {
            "id": "item_001",
            "type": "action_item",
            "text": "Set up the repository structure.",
            "raw_context": "Yashas: I will set up the repository structure by Monday.",
            "speaker": "Yashas",
            "mentioned_owner": "Yashas",
            "mentioned_deadline": "by Monday"
        },
        {
            "id": "item_002",
            "type": "decision",
            "text": "Use Python and Pydantic for agent data contracts.",
            "raw_context": "We all agreed we should use Python with Pydantic.",
            "speaker": None,
            "mentioned_owner": None,
            "mentioned_deadline": None
        }
    ]
}

# 2. Verification of AssignerOutput
assigner_data = {
    "meeting_title": meeting_title,
    "meeting_date": meeting_date,
    "items": [
        {
            "id": "item_001",
            "type": "action_item",
            "text": "Set up the repository structure.",
            "owner": "Yashas",
            "deadline": "2026-07-20",
            "deadline_raw": "by Monday",
            "confidence": "high",
            "source": "explicit"
        },
        {
            "id": "item_002",
            "type": "decision",
            "text": "Use Python and Pydantic for agent data contracts.",
            "owner": None,
            "deadline": None,
            "deadline_raw": None,
            "confidence": None,
            "source": None
        }
    ]
}

# 3. Verification of RouterOutput
router_data = {
    "meeting_title": meeting_title,
    "meeting_date": meeting_date,
    "action_item_table": [
        {
            "id": "item_001",
            "text": "Set up the repository structure.",
            "owner": "Yashas",
            "deadline": "2026-07-20",
            "confidence": "high"
        }
    ],
    "decisions": [
        {
            "id": "item_002",
            "text": "Use Python and Pydantic for agent data contracts."
        }
    ],
    "open_questions": [],
    "follow_up": {
        "slack": {
            "text": "Here are the action items from today's meeting:\n• @Yashas: Set up the repository structure (due 2026-07-20)"
        },
        "email": {
            "subject": "Swarm Project Sync - 2026-07-18 Action Items & Decisions",
            "body": "Hi team,\n\nHere is the summary from today's meeting.\n\nBest,\nMeeting Assistant"
        }
    }
}

def test_roundtrip():
    # Listener roundtrip
    print("Testing ListenerOutput...")
    listener_obj = ListenerOutput(**listener_data)
    listener_json = listener_obj.model_dump_json(indent=2)
    print("Serialized ListenerOutput:\n", listener_json)
    
    # Assigner roundtrip
    print("\nTesting AssignerOutput...")
    assigner_obj = AssignerOutput(**assigner_data)
    assigner_json = assigner_obj.model_dump_json(indent=2)
    print("Serialized AssignerOutput:\n", assigner_json)
    
    # Router roundtrip
    print("\nTesting RouterOutput...")
    router_obj = RouterOutput(**router_data)
    router_json = router_obj.model_dump_json(indent=2)
    print("Serialized RouterOutput:\n", router_json)
    
    # Verify that null values are explicitly present in JSON
    assigner_dict = json.loads(assigner_json)
    decision_item = assigner_dict["items"][1]
    assert "owner" in decision_item and decision_item["owner"] is None, "owner should be present as null"
    assert "deadline" in decision_item and decision_item["deadline"] is None, "deadline should be present as null"
    assert "confidence" in decision_item and decision_item["confidence"] is None, "confidence should be present as null"
    
    print("\nAll schema checks passed successfully!")

if __name__ == "__main__":
    test_roundtrip()
