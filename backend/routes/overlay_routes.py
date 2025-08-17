from flask import Blueprint, request, jsonify, current_app
from flask_pymongo import PyMongo
from bson import ObjectId
from models.overlay import Overlay
from datetime import datetime
import json

overlay_bp = Blueprint('overlays', __name__)

def get_mongo():
    """Get MongoDB instance"""
    return PyMongo(current_app)

@overlay_bp.route('', methods=['GET'])
def get_overlays():
    """Get all overlays"""
    try:
        mongo = get_mongo()
        overlays = list(mongo.db.overlays.find())
        
        # Convert ObjectId to string for JSON serialization
        for overlay in overlays:
            overlay['_id'] = str(overlay['_id'])
            
        return jsonify({
            'success': True,
            'data': overlays,
            'count': len(overlays)
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlay_bp.route('', methods=['POST'])
def create_overlay():
    """Create a new overlay"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
        
        # Create overlay instance
        overlay = Overlay.from_dict(data)
        
        # Validate overlay
        validation_errors = overlay.validate()
        if validation_errors:
            return jsonify({
                'success': False,
                'error': 'Validation failed',
                'details': validation_errors
            }), 400
        
        # Save to database
        mongo = get_mongo()
        result = mongo.db.overlays.insert_one(overlay.to_dict())
        
        # Return created overlay
        created_overlay = mongo.db.overlays.find_one({'_id': result.inserted_id})
        created_overlay['_id'] = str(created_overlay['_id'])
        
        return jsonify({
            'success': True,
            'data': created_overlay,
            'message': 'Overlay created successfully'
        }), 201
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlay_bp.route('/<overlay_id>', methods=['GET'])
def get_overlay(overlay_id):
    """Get a specific overlay by ID"""
    try:
        mongo = get_mongo()
        overlay = mongo.db.overlays.find_one({'_id': ObjectId(overlay_id)})
        
        if not overlay:
            return jsonify({
                'success': False,
                'error': 'Overlay not found'
            }), 404
        
        overlay['_id'] = str(overlay['_id'])
        
        return jsonify({
            'success': True,
            'data': overlay
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlay_bp.route('/<overlay_id>', methods=['PUT'])
def update_overlay(overlay_id):
    """Update an existing overlay"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
        
        mongo = get_mongo()
        
        # Check if overlay exists
        existing_overlay = mongo.db.overlays.find_one({'_id': ObjectId(overlay_id)})
        if not existing_overlay:
            return jsonify({
                'success': False,
                'error': 'Overlay not found'
            }), 404
        
        # Create updated overlay
        overlay = Overlay.from_dict(data)
        overlay.updated_at = datetime.utcnow()
        
        # Validate overlay
        validation_errors = overlay.validate()
        if validation_errors:
            return jsonify({
                'success': False,
                'error': 'Validation failed',
                'details': validation_errors
            }), 400
        
        # Update in database
        result = mongo.db.overlays.update_one(
            {'_id': ObjectId(overlay_id)},
            {'$set': overlay.to_dict()}
        )
        
        if result.modified_count == 0:
            return jsonify({
                'success': False,
                'error': 'No changes made'
            }), 400
        
        # Return updated overlay
        updated_overlay = mongo.db.overlays.find_one({'_id': ObjectId(overlay_id)})
        updated_overlay['_id'] = str(updated_overlay['_id'])
        
        return jsonify({
            'success': True,
            'data': updated_overlay,
            'message': 'Overlay updated successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@overlay_bp.route('/<overlay_id>', methods=['DELETE'])
def delete_overlay(overlay_id):
    """Delete an overlay"""
    try:
        mongo = get_mongo()
        
        # Check if overlay exists
        existing_overlay = mongo.db.overlays.find_one({'_id': ObjectId(overlay_id)})
        if not existing_overlay:
            return jsonify({
                'success': False,
                'error': 'Overlay not found'
            }), 404
        
        # Delete overlay
        result = mongo.db.overlays.delete_one({'_id': ObjectId(overlay_id)})
        
        if result.deleted_count == 0:
            return jsonify({
                'success': False,
                'error': 'Failed to delete overlay'
            }), 500
        
        return jsonify({
            'success': True,
            'message': 'Overlay deleted successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
