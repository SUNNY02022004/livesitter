from datetime import datetime
from bson import ObjectId

class Overlay:
    """Overlay model for managing video overlays"""
    
    def __init__(self, overlay_type, content, position_x=0, position_y=0, 
                 width=100, height=50, opacity=1.0, z_index=1):
        self.overlay_type = overlay_type  # 'text' or 'image'
        self.content = content  # text content or image URL
        self.position_x = position_x
        self.position_y = position_y
        self.width = width
        self.height = height
        self.opacity = opacity
        self.z_index = z_index
        self.created_at = datetime.utcnow()
        self.updated_at = datetime.utcnow()
    
    def to_dict(self):
        """Convert overlay to dictionary"""
        return {
            'overlay_type': self.overlay_type,
            'content': self.content,
            'position_x': self.position_x,
            'position_y': self.position_y,
            'width': self.width,
            'height': self.height,
            'opacity': self.opacity,
            'z_index': self.z_index,
            'created_at': self.created_at,
            'updated_at': self.updated_at
        }
    
    @staticmethod
    def from_dict(data):
        """Create overlay from dictionary"""
        overlay = Overlay(
            overlay_type=data.get('overlay_type', 'text'),
            content=data.get('content', ''),
            position_x=data.get('position_x', 0),
            position_y=data.get('position_y', 0),
            width=data.get('width', 100),
            height=data.get('height', 50),
            opacity=data.get('opacity', 1.0),
            z_index=data.get('z_index', 1)
        )
        
        # Set timestamps if provided
        if 'created_at' in data:
            overlay.created_at = data['created_at']
        if 'updated_at' in data:
            overlay.updated_at = data['updated_at']
            
        return overlay
    
    def validate(self):
        """Validate overlay data"""
        errors = []
        
        if self.overlay_type not in ['text', 'image']:
            errors.append('overlay_type must be either "text" or "image"')
        
        if not self.content:
            errors.append('content is required')
        
        if self.opacity < 0 or self.opacity > 1:
            errors.append('opacity must be between 0 and 1')
        
        if self.width < 0 or self.height < 0:
            errors.append('width and height must be positive')
        
        return errors
