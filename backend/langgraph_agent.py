from typing import TypedDict
from langgraph.graph import StateGraph, END

from tools import (
    summary_tool,
    followup_tool,
)


class CRMState(TypedDict):
    text: str
    task: str
    result: str


def router(state: CRMState):

    if state["task"] == "summary":
        return "summary"

    if state["task"] == "followup":
        return "followup"

    return "summary"


def summary_node(state: CRMState):

    return {
        "result": summary_tool(state["text"])
    }


def followup_node(state: CRMState):

    return {
        "result": followup_tool(state["text"])
    }


builder = StateGraph(CRMState)

builder.add_node("summary", summary_node)
builder.add_node("followup", followup_node)

builder.set_conditional_entry_point(
    router,
    {
        "summary": "summary",
        "followup": "followup",
    }
)

builder.add_edge("summary", END)
builder.add_edge("followup", END)

crm_graph = builder.compile()