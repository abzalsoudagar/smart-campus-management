"""Role-based permission dependencies"""

from typing import List
from fastapi import Depends, HTTPException, status
from app.models.user import User
from app.core.dependencies import get_current_user
from app.core.exceptions import AuthorizationError


def require_roles(allowed_roles: List[str]):
    """Dependency factory to require specific roles"""
    def role_checker(current_user: User = Depends(get_current_user)):
        if current_user.role not in allowed_roles:
            raise AuthorizationError(
                detail=f"Required roles: {', '.join(allowed_roles)}"
            )
        return current_user
    return role_checker


require_student = require_roles(["student"])
require_faculty = require_roles(["faculty"])
require_admin = require_roles(["admin"])
require_student_or_faculty = require_roles(["student", "faculty"])
