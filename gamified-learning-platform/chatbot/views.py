from django.http import JsonResponse
from .knowledge import knowledge


def ask(request):

    question = request.GET.get(
        "q",
        ""
    ).lower()


    for key in knowledge:

        if key in question:

            return JsonResponse({

                "answer":

                knowledge[key]

            })


    return JsonResponse({

        "answer":

        """
Sorry.

I do not know this yet.

Try:
• What is credit line
• Different credit lines
• Explain Credit Line A
• Explain Credit Line B
• Explain Credit Line C
"""

    })