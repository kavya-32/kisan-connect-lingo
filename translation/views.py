from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
import os
import asyncio
from lingodotdev import LingoDotDevEngine

@api_view(['POST'])
def translate_text(request):
    text = request.data.get('text')
    target_locale = request.data.get('target_locale', 'hi')  # Default to Hindi
    source_locale = request.data.get('source_locale', 'en')

    if not text:
        return Response({'error': 'Text is required'}, status=status.HTTP_400_BAD_REQUEST)

    api_key = os.environ.get('LINGODOTDEV_API_KEY')
    if not api_key:
        return Response({'error': 'API key not configured'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    async def async_translate():
        async with LingoDotDevEngine({"api_key": api_key}) as engine:
            result = await engine.localize_text(
                text,
                {"source_locale": source_locale, "target_locale": target_locale}
            )
            return result

    try:
        # Run the async function synchronously
        result = asyncio.run(async_translate())
        return Response({'translated_text': result})
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
