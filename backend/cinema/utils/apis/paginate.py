
from django.core.paginator import Paginator
from utils import messages
from utils.constants import DEFAULT_PAGE_SIZE, PAGE_SIZE_MAX


def paginate_response_data(request_data, data):
    page = int(request_data.get("page", 1))
    page_size = int(request_data.get("page_size", DEFAULT_PAGE_SIZE))

    if page_size == 0:
        page_size = len(data) + 1
    elif page_size < 0:
        raise ValueError(messages.NEGATIVE_PAGE_SIZE)
    elif page_size > PAGE_SIZE_MAX:
        raise ValueError(messages.OVER_PAGE_SIZE_MAX.format(PAGE_SIZE_MAX))

    paginator = Paginator(data, page_size)

    total_pages = paginator.num_pages

    if int(total_pages) < page:
        page_number = page
        content = []
    else:
        current_page = paginator.page(page)
        page_number = current_page.number
        content = current_page.object_list

    total = paginator.count

    return {
        "total_rows": total,
        "total_pages": total_pages,
        "current_page": page_number,
        "page_size": page_size,
        "content": content,
    }
