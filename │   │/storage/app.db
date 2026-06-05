from typing import Dict, Any

class IRBuilder:
    def __init__(self):
        self.ir = {
            "entities": [],
            "rules": [],
            "workflows": [],
            "apis": [],
            "events": [],
            "security": {}
        }

    def add_entity(self, entity: Dict[str, Any]):
        self.ir["entities"].append(entity)

    def add_rule(self, rule: Dict[str, Any]):
        self.ir["rules"].append(rule)

    def add_workflow(self, workflow: Dict[str, Any]):
        self.ir["workflows"].append(workflow)

    def add_api(self, api: Dict[str, Any]):
        self.ir["apis"].append(api)

    def add_event(self, event: Dict[str, Any]):
        self.ir["events"].append(event)

    def set_security(self, security: Dict[str, Any]):
        self.ir["security"] = security

    def build_ir(self) -> Dict[str, Any]:
        return self.ir