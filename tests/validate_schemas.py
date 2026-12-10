from pathlib import Path
import json
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
SCHEMA_DIR = ROOT / "schemas"
FIXTURE_DIR = ROOT / "tests" / "fixtures"
schema_files = sorted(SCHEMA_DIR.glob("*.schema.json"))
if not schema_files:
    raise SystemExit("No JSON schemas found")

format_checker = FormatChecker()
validated_fixtures = 0

for path in schema_files:
    schema = json.loads(path.read_text(encoding="utf-8"))
    Draft202012Validator.check_schema(schema)
    print(f"OK schema: {path.relative_to(ROOT)}")

    fixture = FIXTURE_DIR / f"{path.name.removesuffix('.schema.json')}.json"
    if fixture.exists():
        instance = json.loads(fixture.read_text(encoding="utf-8"))
        errors = sorted(
            Draft202012Validator(schema, format_checker=format_checker).iter_errors(instance),
            key=lambda error: list(error.absolute_path),
        )
        if errors:
            details = "; ".join(
                f"{'/'.join(map(str, error.absolute_path)) or '<root>'}: {error.message}"
                for error in errors
            )
            raise SystemExit(f"INVALID fixture {fixture.relative_to(ROOT)}: {details}")
        validated_fixtures += 1
        print(f"OK fixture: {fixture.relative_to(ROOT)}")

print(f"Validated {len(schema_files)} JSON schemas and {validated_fixtures} fictional fixtures.")
