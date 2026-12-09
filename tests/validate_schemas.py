from pathlib import Path
import json
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
schema_files = sorted((ROOT / "schemas").glob("*.schema.json"))
if not schema_files:
    raise SystemExit("No JSON schemas found")

for path in schema_files:
    schema = json.loads(path.read_text(encoding="utf-8"))
    Draft202012Validator.check_schema(schema)
    print(f"OK schema: {path.relative_to(ROOT)}")

print(f"Validated {len(schema_files)} JSON schemas.")
