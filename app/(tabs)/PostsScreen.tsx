import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import PostCard from "../../components/PostCard";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function PostsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }
{

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => setSelectedPost(item)}
          />
        )}
      />

      {selectedPost && (
        <View style={styles.detail}>
          <Text style={styles.title}>{selectedPost.title}</Text>
          <Text>{selectedPost.body}</Text>

          <Text
            style={styles.close}
            onPress={() => setSelectedPost(null)}
          >
            Zatvori
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  detail: {
    backgroundColor: "#eee",
    padding: 15,
    borderRadius: 10,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  close: {
    marginTop: 10,
    color: "blue",
  },
});