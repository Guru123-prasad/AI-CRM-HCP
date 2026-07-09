from langgraph_agent import crm_graph

response = crm_graph.invoke({
    "text": """
Met Dr Rahul at Apollo Hospital.
Discussed CardioPlus.
Doctor requested more samples.
Follow up next Monday.
"""
})

print(response)
