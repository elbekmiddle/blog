import { Injectable } from '@nestjs/common';

@Injectable()
export class BlogService {
	getBlogData() {
		return {
			title: 'My First Blog Post',
			content: 'This is the content of my first blog post.',
			author: 'arc1tect',
			date: new Date().toDateString(),
			tags: ['nestjs', 'blog', 'typescript'],
			blogImage: 'https://example.com/blog-image.jpg',
			reviews: 50,
			reviewScores: [5, 4, 5, 3, 5],
			likes: 100,
			comments: [
				{
					name: 'John Doe',
					comment: 'Great post! Thanks for sharing.',
					date: new Date().toDateString(),
				},
				{
					name: 'Jane Smith',
					comment: 'I found this very helpful. Looking forward to more posts!',
					date: new Date().toDateString(),
					replies: [
						{
							name: 'arc1tect',
							comment: 'Thank you, Jane! I will be posting more soon.',
							date: new Date().toDateString(),
						},
					],

				}
			]
		}
	} 
}