from utils.exceptions import exceptions
from utils.exceptions.base import BaseException, ExceptionQueue

# Load exceptions from utils/exceptions/exceptions.py
ParseError = exceptions.ParseError
ValidationError = exceptions.ValidationError
ExceptionQueue = ExceptionQueue
BaseException = BaseException

__all__ = ['ParseError', 'ValidationError']
