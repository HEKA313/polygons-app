from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def checker_intersections(request):
	return Response({
		"valid":True,
		"intersections":[]
	})
